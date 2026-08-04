const prisma = require('../database/prisma');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { randomUUID } = require('crypto');

async function register(data) {
  if (!data.nombre || !data.correo || !data.password) throw new Error('nombre, correo y password son obligatorios');
  if (data.password.length < 6) throw new Error('La contraseña debe tener mínimo 6 caracteres');
  const existe = await prisma.usuario.findUnique({ where: { correo: data.correo } });
  if (existe) throw new Error('El correo ya está registrado');
  const passwordHash = await bcrypt.hash(data.password, 10);
  return prisma.usuario.create({
    data: { usuarioid: randomUUID(), nombre: data.nombre, correo: data.correo, password: passwordHash, rol: 'CLIENTE' },
    select: { id: true, usuarioid: true, nombre: true, correo: true, rol: true, createdAt: true }
  });
}

async function login(data) {
  const usuario = await prisma.usuario.findUnique({ where: { correo: data.correo } });
  if (!usuario || !(await bcrypt.compare(data.password || '', usuario.password))) throw new Error('Correo o contraseña incorrectos');
  const token = jwt.sign({ id: usuario.id, rol: usuario.rol }, process.env.JWT_SECRET, { expiresIn: '24h' });
  return {
    usuario: { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol, createdAt: usuario.createdAt },
    token
  };
}

module.exports = { register, login };
