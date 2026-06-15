class CacheManager {
  constructor() {
    this.storage = new Map()
  }

  get(key) {
    const item = this.storage.get(key)

    if (!item) return null

    if (item.expiresAt && item.expiresAt <= Date.now()) {
      this.storage.delete(key)
      return null
    }

    return item.value
  }

  set(key, value, ttl = 0) {
    this.storage.set(key, {
      value,
      createdAt: Date.now(),
      expiresAt: ttl > 0 ? Date.now() + ttl : null,
    })
  }

  remove(key) {
    this.storage.delete(key)
  }

  clear() {
    this.storage.clear()
  }

  clearNamespace(namespace) {
    Array.from(this.storage.keys()).forEach((key) => {
      if (key.startsWith(namespace + ':')) {
        this.storage.delete(key)
      }
    })
  }

  makeKey(namespace, payload = {}) {
    return namespace + ':' + this.stableStringify(payload)
  }

  stableStringify(value) {
    if (value === null || typeof value !== 'object') {
      return JSON.stringify(value)
    }

    if (Array.isArray(value)) {
      return (
        '[' + value.map((item) => this.stableStringify(item)).join(',') + ']'
      )
    }

    return (
      '{' +
      Object.keys(value)
        .sort()
        .map(
          (key) => JSON.stringify(key) + ':' + this.stableStringify(value[key]),
        )
        .join(',') +
      '}'
    )
  }
}

const GCache = new CacheManager()

export default GCache
