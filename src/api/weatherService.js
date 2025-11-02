import axios from 'axios';

const KEY = process.env.REACT_APP_WEATHER_API_KEY;
const BASE = 'https://api.weatherapi.com/v1';

if (!KEY) {
  console.warn('REACT_APP_WEATHER_API_KEY is not set. Put your key in .env');
}

const client = axios.create({
  baseURL: BASE,
  params: { key: KEY }
});

export async function fetchCurrent(q) {
  const res = await client.get('/current.json', { params: { q } });
  return res.data;
}

export async function fetchForecast(q, days=7, hours=false) {
  const res = await client.get('/forecast.json', { params: { q, days, hour: hours } });
  return res.data;
}

export async function fetchHistory(q, dt){
  // dt in YYYY-MM-DD
  const res = await client.get('/history.json', { params: { q, dt }});
  return res.data;
}

export async function searchCities(query) {
  const res = await client.get('/search.json', { params: { q: query }});
  return res.data;
}
