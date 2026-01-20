const cache = new Map()
const CACHE_DURATION = 2 * 60 * 1000 // 2 minutos

export function getCache(city) {
  const entry = cache.get(city)
  if (!entry) return null

  const now = Date.now()
  if (now - entry.timestamp > CACHE_DURATION) {
    cache.delete(city)
    return null
  }

  return entry.data
}

export function setCache(city, data) {
  cache.set(city, { data, timestamp: Date.now() })
}