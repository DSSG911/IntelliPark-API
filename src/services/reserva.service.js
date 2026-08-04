const prisma = require('../database/prisma');
async function crearReserva(data, usuarioId){
  const vehiculoId=Number(data.vehiculoId), parqueaderoId=Number(data.parqueaderoId), fecha=new Date(data.fecha);
  if(Number.isNaN(fecha.getTime())) throw new Error('Fecha inválida');
  const [v,p]=await Promise.all([prisma.vehiculo.findUnique({where:{id:vehiculoId}}),prisma.parqueadero.findUnique({where:{id:parqueaderoId}})]);
  if(!v || v.usuarioId!==Number(usuarioId)) throw new Error('El vehículo no pertenece al usuario');
  if(!p) throw new Error('Parqueadero no encontrado');
  if(fecha < new Date()) throw new Error('La reserva debe ser futura');
  return prisma.reserva.create({data:{usuarioId:Number(usuarioId),vehiculoId,parqueaderoId,fecha,estado:'PENDIENTE'},include:{vehiculo:true,parqueadero:true}});
}
async function listarReservas(usuarioId,admin=false){return prisma.reserva.findMany({where:admin?undefined:{usuarioId:Number(usuarioId)},include:{vehiculo:true,parqueadero:true,pagos:true},orderBy:{fecha:'desc'}});}
async function obtenerReserva(id,usuarioId,admin=false){const r=await prisma.reserva.findUnique({where:{id:Number(id)},include:{vehiculo:true,parqueadero:true,pagos:true}});if(!r||(!admin&&r.usuarioId!==Number(usuarioId)))return null;return r;}
async function actualizarReserva(id,data,usuarioId,admin=false){const r=await obtenerReserva(id,usuarioId,admin);if(!r)throw new Error('Reserva no encontrada o no autorizada');return prisma.reserva.update({where:{id:Number(id)},data:{estado:data.estado,fecha:data.fecha?new Date(data.fecha):undefined}});}
async function cancelarReserva(id,usuarioId,admin=false){return actualizarReserva(id,{estado:'CANCELADA'},usuarioId,admin);}
module.exports={crearReserva,listarReservas,obtenerReserva,actualizarReserva,cancelarReserva};
