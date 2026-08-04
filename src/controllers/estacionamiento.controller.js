const service = require('../services/estacionamiento.service');
const ok = (fn, code=200) => async (req,res) => { try { const r=await fn(req,res); if(r!==undefined)res.status(code).json(r); } catch(e){res.status(400).json({error:e.message});} };
const crearEstacionamiento=ok(req=>service.crearEstacionamiento(req.body),201);
const obtenerEstacionamientos=ok(()=>service.obtenerEstacionamientos());
const obtenerEstacionamientoPorId=ok(req=>service.obtenerEstacionamientoPorId(req.params.id));
const actualizarEstacionamiento=ok(req=>service.actualizarEstacionamiento(req.params.id,req.body));
const eliminarEstacionamiento=ok(async req=>{await service.eliminarEstacionamiento(req.params.id);return {mensaje:'Estacionamiento eliminado correctamente'};});
const registrarSalida=ok(req=>service.registrarSalida(req.params.id));
module.exports={crearEstacionamiento,obtenerEstacionamientos,obtenerEstacionamientoPorId,actualizarEstacionamiento,eliminarEstacionamiento,registrarSalida};
