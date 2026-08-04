const prisma = require('../database/prisma');

async function crearVehiculo(data, usuarioId) {
  return prisma.vehiculo.create({ data: {
    placa: data.placa, marca: data.marca, modelo: data.modelo, color: data.color, tipo: data.tipo,
    usuario: { connect: { id: Number(usuarioId) } }
  }});
}
async function obtenerVehiculos(usuarioId, esAdmin = false) {
  return prisma.vehiculo.findMany({ where: esAdmin ? undefined : { usuarioId: Number(usuarioId) }, include: { usuario: { select: { id: true, nombre: true, correo: true } } } });
}
async function obtenerVehiculoPorId(id, usuarioId, esAdmin = false) {
  const v = await prisma.vehiculo.findUnique({ where: { id: Number(id) }, include: { usuario: { select: { id: true, nombre: true, correo: true } } } });
  if (!v || (!esAdmin && v.usuarioId !== Number(usuarioId))) return null;
  return v;
}
async function actualizarVehiculo(id, data, usuarioId, esAdmin = false) {
  const actual = await obtenerVehiculoPorId(id, usuarioId, esAdmin);
  if (!actual) throw new Error('Vehículo no encontrado o no autorizado');
  return prisma.vehiculo.update({ where: { id: Number(id) }, data: { placa: data.placa, marca: data.marca, modelo: data.modelo, color: data.color, tipo: data.tipo } });
}
async function eliminarVehiculo(id, usuarioId, esAdmin = false) {
    const vehiculoId = Number(id);

    if (!Number.isInteger(vehiculoId)) {
        throw new Error("ID de vehículo inválido");
    }

    const actual = await obtenerVehiculoPorId(
        vehiculoId,
        usuarioId,
        esAdmin
    );

    if (!actual) {
        throw new Error("Vehículo no encontrado o no autorizado");
    }

    return prisma.$transaction(async (tx) => {

        // 1. Buscar las reservas del vehículo
        const reservas = await tx.reserva.findMany({
            where: {
                vehiculoId: vehiculoId
            },
            select: {
                id: true
            }
        });

        const reservaIds = reservas.map(reserva => reserva.id);

        // 2. Eliminar pagos relacionados con esas reservas
        if (reservaIds.length > 0) {
            await tx.pago.deleteMany({
                where: {
                    reservaId: {
                        in: reservaIds
                    }
                }
            });
        }

        // 3. Eliminar reservas
        await tx.reserva.deleteMany({
            where: {
                vehiculoId: vehiculoId
            }
        });

        // 4. Eliminar registros de estacionamiento
        await tx.estacionamiento.deleteMany({
            where: {
                vehiculoId: vehiculoId
            }
        });

        // 5. Finalmente eliminar el vehículo
        return tx.vehiculo.delete({
            where: {
                id: vehiculoId
            }
        });
    });
}
module.exports = { crearVehiculo, obtenerVehiculos, obtenerVehiculoPorId, actualizarVehiculo, eliminarVehiculo };
