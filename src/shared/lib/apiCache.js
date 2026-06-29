const cache = new Map()

function stableStringify(value) {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value)
  }

  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(',')}]`
  }

  return `{${Object.keys(value)
    .sort()
    .map((key) => `${JSON.stringify(key)}:${stableStringify(value[key])}`)
    .join(',')}}`
}

export function makeCacheKey(namespace, payload = {}) {
  return `${namespace}:${stableStringify(payload)}`
}

export function getCache(key) {
  const item = cache.get(key)

  if (!item) return null

  if (item.expiresAt && item.expiresAt <= Date.now()) {
    cache.delete(key)
    return null
  }

  return item.value
}

export function setCache(key, value, ttl = 0) {
  cache.set(key, {
    value,
    expiresAt: ttl > 0 ? Date.now() + ttl : null,
  })
}

export function clearCacheNamespace(namespace) {
  Array.from(cache.keys()).forEach((key) => {
    if (key.startsWith(`${namespace}:`)) {
      cache.delete(key)
    }
  })
}

export async function cachedApiCall(namespace, payload, loader, ttl) {
  const key = makeCacheKey(namespace, payload)
  const cached = getCache(key)

  if (cached !== null) {
    return cached
  }

  const value = await loader()
  setCache(key, value, ttl)

  return value
}
