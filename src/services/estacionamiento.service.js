const prisma = require('../database/prisma');

async function crearEstacionamiento(data) {
  const parqueaderoId = Number(data.parqueaderoId), vehiculoId = Number(data.vehiculoId);
  return prisma.$transaction(async tx => {
    const p = await tx.parqueadero.findUnique({where:{id:parqueaderoId}});
    if(!p) throw new Error('Parqueadero no encontrado');
    if(p.disponibles <= 0) throw new Error('No hay cupos disponibles');
    const v = await tx.vehiculo.findUnique({where:{id:vehiculoId}});
    if(!v) throw new Error('Vehículo no encontrado');
    const activo = await tx.estacionamiento.findFirst({where:{vehiculoId, estado:'OCUPADO'}});
    if(activo) throw new Error('El vehículo ya está estacionado');
    const e = await tx.estacionamiento.create({data:{parqueaderoId,vehiculoId,horaEntrada:new Date(),estado:'OCUPADO'}});
    await tx.parqueadero.update({where:{id:parqueaderoId},data:{disponibles:{decrement:1}}});
    return e;
  });
}
async function obtenerEstacionamientos(){return prisma.estacionamiento.findMany({include:{parqueadero:true,vehiculo:true},orderBy:{createdAt:'desc'}});}
async function obtenerEstacionamientoPorId(id){return prisma.estacionamiento.findUnique({where:{id:Number(id)},include:{parqueadero:true,vehiculo:true}});}
async function actualizarEstacionamiento(id,data){return prisma.estacionamiento.update({where:{id:Number(id)},data});}
async function eliminarEstacionamiento(id){return prisma.$transaction(async tx=>{const e=await tx.estacionamiento.findUnique({where:{id:Number(id)}}); if(!e)throw new Error('Estacionamiento no encontrado'); const r=await tx.estacionamiento.delete({where:{id:Number(id)}}); if(e.estado==='OCUPADO') await tx.parqueadero.update({where:{id:e.parqueaderoId},data:{disponibles:{increment:1}}}); return r;});}
async function registrarSalida(id){return prisma.$transaction(async tx=>{const e=await tx.estacionamiento.findUnique({where:{id:Number(id)}});if(!e)throw new Error('Estacionamiento no encontrado');if(e.estado==='LIBRE')return e;const r=await tx.estacionamiento.update({where:{id:Number(id)},data:{horaSalida:new Date(),estado:'LIBRE'}});await tx.parqueadero.update({where:{id:e.parqueaderoId},data:{disponibles:{increment:1}}});return r;});}
module.exports={crearEstacionamiento,obtenerEstacionamientos,obtenerEstacionamientoPorId,actualizarEstacionamiento,eliminarEstacionamiento,registrarSalida};
