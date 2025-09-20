import 'dotenv/config';
import express from 'express';
import { appAuth } from './middleware/appAuth.js';
import { getSources, getTopHeadlines, getEverything } from './newsapiClient.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware global de autenticación de TU API
app.use(appAuth);

// Healthcheck
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'newsapi-proxy', time: new Date().toISOString() });
});

/**
 * GET /api/sources
 * Params soportados: category, language, country
 * Doc: https://newsapi.org/docs/endpoints/sources
 */
app.get('/api/sources', async (req, res) => {
  try {
    const data = await getSources(req.query);
    res.json(data);
  } catch (err) {
    handleError(err, res);
  }
});

/**
 * GET /api/top-headlines
 * Params: q, country, category, sources, pageSize, page
 * Regla: NO mezclar sources con country/category
 * Doc: https://newsapi.org/docs/endpoints/top-headlines
 */
app.get('/api/top-headlines', async (req, res) => {
  try {
    const data = await getTopHeadlines(req.query);
    res.json(data);
  } catch (err) {
    handleError(err, res);
  }
});

/**
 * GET /api/news (Everything)
 * Params (principales): q (query requerida para búsquedas útiles),
 * qInTitle, sources, domains, excludeDomains, from, to, language,
 * sortBy (relevancy|popularity|publishedAt), pageSize, page, searchIn
 * Doc: https://newsapi.org/docs/endpoints/everything
 */
app.get('/api/news', async (req, res) => {
  try {
    const data = await getEverything(req.query);
    res.json(data);
  } catch (err) {
    handleError(err, res);
  }
});

// Manejador de errores consistente
function handleError(err, res) {
  const status = err.status || (err.response && err.response.status) || 500;
  const payload = {
    error: true,
    message:
      err.message ||
      (err.response && err.response.data && err.response.data.message) ||
      'Error inesperado',
  };

  // Si NewsAPI devuelve info útil, propágala
  if (err.response && err.response.data) {
    payload.upstream = err.response.data;
  }
  res.status(status).json(payload);
}

app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});
