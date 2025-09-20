import axios from 'axios';

const BASE = 'https://newsapi.org/v2';
const KEY = process.env.NEWSAPI_KEY;

if (!KEY) {
  console.warn('[WARN] NEWSAPI_KEY no está definido. Configura tu .env');
}

export async function getSources(params = {}) {
  // /v2/top-headlines/sources
  const url = `${BASE}/top-headlines/sources`;
  const { category, language, country } = params;

  const resp = await axios.get(url, {
    headers: { 'X-Api-Key': KEY },
    params: { category, language, country }
  });
  return resp.data;
}

export async function getTopHeadlines(params = {}) {
  // /v2/top-headlines
  // OJO: No se puede mezclar sources con country/category (regla de NewsAPI)
  const url = `${BASE}/top-headlines`;
  const { q, country, category, sources, pageSize, page } = params;

  // Validación básica de la regla de mezcla:
  if (sources && (country || category)) {
    const msg = 'No se puede mezclar "sources" con "country" o "category" según NewsAPI.';
    const error = new Error(msg);
    error.status = 400;
    throw error;
  }

  const resp = await axios.get(url, {
    headers: { 'X-Api-Key': KEY },
    params: { q, country, category, sources, pageSize, page }
  });
  return resp.data;
}

export async function getEverything(params = {}) {
  // /v2/everything
  const url = `${BASE}/everything`;
  const {
    q, qInTitle, sources, domains, excludeDomains, from, to,
    language, sortBy, pageSize, page, searchIn
  } = params;

  const resp = await axios.get(url, {
    headers: { 'X-Api-Key': KEY },
    params: {
      q, qInTitle, sources, domains, excludeDomains, from, to,
      language, sortBy, pageSize, page, searchIn
    }
  });
  return resp.data;
}
