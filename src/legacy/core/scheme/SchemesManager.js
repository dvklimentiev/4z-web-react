import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'
import GCache from '@/core/cache/CacheManager'

const SCHEMES_LIST_TTL = 60 * 1000
const SCHEME_DETAIL_TTL = 24 * 60 * 60 * 1000

export default class SchemesManager {
  constructor(ajwsx) {
    if (!(ajwsx instanceof AJWSQuery)) throw new Error('Invalid parameter type')
    this.connector = ajwsx
  }
  find(filter, callback) {
    const cacheKey = GCache.makeKey('schemes.find', filter || {})
    const cached = GCache.get(cacheKey)

    if (cached) {
      if (typeof callback === 'function') callback(cached)
      return
    }

    this.connector.query('schemes.find', filter, (result) => {
      if (!result?.error) {
        GCache.set(cacheKey, result, SCHEMES_LIST_TTL)
      }

      if (typeof callback === 'function') callback(result)
    })
  }

  get(id, callback) {
    const request = {
      id: parseInt(id),
    }

    const cacheKey = GCache.makeKey('schemes.get', request)
    const cached = GCache.get(cacheKey)

    if (cached) {
      if (typeof callback === 'function') callback(cached)
      return
    }

    this.connector.query('schemes.get', request, (result) => {
      if (!result?.error) {
        GCache.set(cacheKey, result, SCHEME_DETAIL_TTL)
      }

      if (typeof callback === 'function') callback(result)
    })
  }

  update(id, attr, callback) {
    let request = {
      id: id,
      attr: attr,
    }

    this.connector.query('schemes.update', request, (result) => {
      if (!result?.error) {
        GCache.clearNamespace('schemes.find')
        GCache.remove(GCache.makeKey('schemes.get', { id: parseInt(id) }))
      }

      if (typeof callback === 'function') callback(result)
    })
  }

  create(attr, callback) {
    let request = {
      attr: attr,
    }

    this.connector.query('schemes.create', request, (result) => {
      if (!result?.error) {
        GCache.clearNamespace('schemes.find')
      }

      if (typeof callback === 'function') callback(result)
    })
  }

  remove(id, callback) {
    let request = {
      id: id,
    }

    this.connector.query('schemes.remove', request, (result) => {
      if (!result?.error) {
        GCache.clearNamespace('schemes.find')
        GCache.remove(GCache.makeKey('schemes.get', { id: parseInt(id) }))
      }

      if (typeof callback === 'function') callback(result)
    })
  }
}
