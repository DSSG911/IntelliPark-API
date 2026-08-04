const s=require('../services/pago.service');const admin=r=>r.usuario.rol==='ADMIN';
async function crear(req,res){try{res.status(201).json(await s.crearPago(req.body,req.usuario.id));}catch(e){res.status(400).json({error:e.message});}}
async function listar(req,res){try{res.json(await s.listarPagos(req.usuario.id,admin(req)));}catch(e){res.status(500).json({error:e.message});}}
module.exports={crear,listar};
