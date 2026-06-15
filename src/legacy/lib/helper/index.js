export default class Helper {
  static getUrlParams(search) {
    let hashes = search.slice(search.indexOf('?') + 1).split('&')
    let params = {}
    hashes.map((hash) => {
      const [key, val] = hash.split('=')
      params[key] = decodeURIComponent(val)
    })
    return params
  }
}
