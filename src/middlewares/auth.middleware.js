const jwt=require('jsonwebtoken');
function verificarToken(req,res,next){const h=req.headers.authorization||'';if(!h.startsWith('Bearer '))return res.status(401).json({error:'Token no proporcionado'});try{req.usuario=jwt.verify(h.slice(7),process.env.JWT_SECRET);next();}catch(e){return res.status(401).json({error:'Token inválido o expirado'});}}
module.exports=verificarToken;
