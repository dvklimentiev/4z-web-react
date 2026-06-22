export default class ElementLibs {
  constructor(config) {
    let bundle = this
    bundle.libs = config ? config : {}
  }
  getClass(type) {
    let bundle = this
    let lib = Object.keys(bundle.libs).reduce((res, key) => { return res.concat(bundle.libs[key])}, []).filter((a) => a.name == type)
    return lib instanceof Array && lib[0] ? lib[0].class : null
  }
}