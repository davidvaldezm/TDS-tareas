// Middleware simple de API Key propia (app-level)
export function appAuth(req, res, next) {
  const headerKey = req.header('x-api-key');
  const expected = process.env.APP_API_KEY;

  if (!expected) {
    return res.status(500).json({ error: 'APP_API_KEY no configurado en el servidor' });
  }
  if (!headerKey || headerKey !== expected) {
    return res.status(401).json({ error: 'No autorizado: x-api-key inválido o ausente' });
  }
  next();
}
