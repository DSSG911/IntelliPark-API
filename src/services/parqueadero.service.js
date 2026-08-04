const prisma=require('../database/prisma');
async function crearParqueadero(data){const capacidad=Number(data.capacidad);return prisma.parqueadero.create({data:{nombre:data.nombre,direccion:data.direccion,capacidad,disponibles:data.disponibles===undefined?capacidad:Number(data.disponibles)}});}
async function obtenerParqueaderos(){return prisma.parqueadero.findMany({orderBy:{id:'asc'}});}
async function obtenerParqueaderoPorId(id){return prisma.parqueadero.findUnique({where:{id:Number(id)},include:{estacionamientos:{where:{estado:'OCUPADO'},include:{vehiculo:true}}}});}
async function actualizarParqueadero(id,data){return prisma.parqueadero.update({where:{id:Number(id)},data:{nombre:data.nombre,direccion:data.direccion,capacidad:Number(data.capacidad),disponibles:Number(data.disponibles)}});}
async function eliminarParqueadero(id){return prisma.parqueadero.delete({where:{id:Number(id)}});}
module.exports={crearParqueadero,obtenerParqueaderos,obtenerParqueaderoPorId,actualizarParqueadero,eliminarParqueadero};
