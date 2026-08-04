const authService = require('../services/auth.service');

async function register(req, res) {
  try {
    const usuario = await authService.register(req.body);
    res.status(201).json({ mensaje: 'Usuario registrado correctamente', usuario });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

async function login(req, res) {
  try {
    const resultado = await authService.login(req.body);
    res.json({ mensaje: 'Inicio de sesión exitoso', ...resultado });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
}

module.exports = { register, login };
