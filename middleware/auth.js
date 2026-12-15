const jwt = require('jsonwebtoken');

// middleware que valida el token (jwt) guardado en la cookie HttpOnly para permitir el acceso a rutas protegidas
function verificarToken(req, res, next) {
  const token = req.cookies?.token;
  if (!token) {
    return res.status(401).json({ error: 'No hay sesión iniciada' });
  }

  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Sesión inválida o vencida' });
  }
}

module.exports = verificarToken;