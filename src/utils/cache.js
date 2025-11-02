const PREFIX = 'weather_cache_v1';
const DEFAULT_TTL = 300000; // 5 minutes

export function setCache(key, value, ttl=DEFAULT_TTL){
  const item = { ts: Date.now(), ttl, value };
  localStorage.setItem(PREFIX + ':' + key, JSON.stringify(item));
}

export function getCache(key){
  const raw = localStorage.getItem(PREFIX + ':' + key);
  if(!raw) return null;
  try {
    const item = JSON.parse(raw);
    if (Date.now() - item.ts > item.ttl) {
      localStorage.removeItem(PREFIX + ':' + key);
      return null;
    }
    return item.value;
  } catch(e){
    localStorage.removeItem(PREFIX + ':' + key);
    return null;
  }
}

export function clearCache(){
  Object.keys(localStorage).forEach(k=>{
    if(k.startsWith(PREFIX+':')) localStorage.removeItem(k);
  });
}
