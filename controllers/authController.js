const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const Usuario = require('../models/Usuario');

// valida el usuario y la contraseña para iniciar sesión y devuelve un token de acceso jwt
exports.login = async (req, res) => {
  try {
    const { usuario, password, recordar } = req.body;
    const user = await Usuario.findOne({ usuario });
    if (!user || !(await user.compararPassword(password))) {
      return res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
    }

    const token = jwt.sign(
      { id: user._id, usuario: user.usuario, rol: user.rol },
      process.env.JWT_SECRET,
      { expiresIn: recordar === true ? '30d' : '8h' }
    );

    res.cookie('token', token, {
      httpOnly: true,                                 
      secure: process.env.NODE_ENV === 'production',  
      sameSite: 'strict',                              
      maxAge: recordar === true ? 30 * 24 * 60 * 60 * 1000 : undefined, 
    });
    res.json({ ok: true });  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// permite al administrador cambiar su contraseña actual por una nueva validando su clave previa
exports.cambiarPassword = async (req, res) => {
  try {
    const { passwordActual, nuevaPassword } = req.body;
    if (!passwordActual || !nuevaPassword) {
      return res.status(400).json({ error: 'Faltan datos' });
    }
    if (nuevaPassword.length < 6) {
      return res.status(400).json({ error: 'La nueva contraseña debe tener al menos 6 caracteres' });
    }

    const user = await Usuario.findById(req.usuario.id);
    if (!user || !(await user.compararPassword(passwordActual))) {
      return res.status(401).json({ error: 'La contraseña actual es incorrecta' });
    }

    user.passwordHash = await bcrypt.hash(nuevaPassword, 10);
    await user.save();

    res.json({ mensaje: 'Contraseña actualizada correctamente' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.logout = (req, res) => {
  res.clearCookie('token', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict' });
  res.json({ ok: true });
};