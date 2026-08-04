const service = require('../services/vehiculo.service');
const esAdmin = req => req.usuario.rol === 'ADMIN';
async function crearVehiculo(req, res) {
    try {
        const { placa, marca, modelo } = req.body;

        if (!placa || !marca || !modelo) {
            return res.status(400).json({
                error: "Placa, marca y modelo son obligatorios"
            });
        }

        res.status(201).json(
            await service.crearVehiculo(
                req.body,
                req.usuario.id
            )
        );

    } catch (e) {
        res.status(400).json({
            error: e.message
        });
    }
}
async function obtenerVehiculos(req,res){ try { res.json(await service.obtenerVehiculos(req.usuario.id, esAdmin(req))); } catch(e){ res.status(500).json({error:e.message}); } }
async function obtenerVehiculoPorId(req,res){ try { const x=await service.obtenerVehiculoPorId(req.params.id,req.usuario.id,esAdmin(req)); if(!x)return res.status(404).json({error:'Vehículo no encontrado'}); res.json(x); } catch(e){res.status(500).json({error:e.message});} }
async function actualizarVehiculo(req,res){ try { res.json(await service.actualizarVehiculo(req.params.id,req.body,req.usuario.id,esAdmin(req))); } catch(e){res.status(400).json({error:e.message});} }
async function eliminarVehiculo(req,res){ try { await service.eliminarVehiculo(req.params.id,req.usuario.id,esAdmin(req)); res.json({mensaje:'Vehículo eliminado correctamente'}); } catch(e){res.status(400).json({error:e.message});} }
module.exports={crearVehiculo,obtenerVehiculos,obtenerVehiculoPorId,actualizarVehiculo,eliminarVehiculo};
