export default class Enum {
  value(key) {
    let bundle = this
    if (key in bundle) return bundle[key]
    else throw new Error('Key is not contained in enum')
  }
  from(val) {
    let bundle = this
    for (const [key, value] of Object.entries(bundle)) {
      if (value == val) return key
    }
    throw new Error('Value is not contained in enum')
  }
}
