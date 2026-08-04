const s=require('../services/reserva.service'); const admin=r=>r.usuario.rol==='ADMIN';
async function crear(req,res){try{res.status(201).json(await s.crearReserva(req.body,req.usuario.id));}catch(e){res.status(400).json({error:e.message});}}
async function listar(req,res){try{res.json(await s.listarReservas(req.usuario.id,admin(req)));}catch(e){res.status(500).json({error:e.message});}}
async function obtener(req,res){try{const r=await s.obtenerReserva(req.params.id,req.usuario.id,admin(req));if(!r)return res.status(404).json({error:'Reserva no encontrada'});res.json(r);}catch(e){res.status(500).json({error:e.message});}}
async function actualizar(req,res){try{res.json(await s.actualizarReserva(req.params.id,req.body,req.usuario.id,admin(req)));}catch(e){res.status(400).json({error:e.message});}}
async function cancelar(req,res){try{res.json(await s.cancelarReserva(req.params.id,req.usuario.id,admin(req)));}catch(e){res.status(400).json({error:e.message});}}
module.exports={crear,listar,obtener,actualizar,cancelar};
