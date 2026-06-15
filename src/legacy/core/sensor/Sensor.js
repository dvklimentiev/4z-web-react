export default class Sensor {
    constructor(data) {
      this.id = data.id
      this.currentError = null

      this._meta = {
        owner: data && typeof data.owner == "number" ? data.owner : null,
        address: data && typeof data.address == "string" ? data.address : null,
        manufacturer: data && typeof data.manufacturer == "string" ? data.manufacturer : null,
        firmware: data && typeof data.firmware == "string" ? data.firmware : null,
        logo: data && typeof data.logo == "string" ? data.logo : null,
        num: data && typeof data.num == "number" ? data.num : null,
        device: data && typeof data.device == "number" ? data.device : null,
        uin: data && typeof data.uin == "string" ? data.uin : null,
        permission: data && typeof data.permission == "number" ? data.permission : 0,
        made: data && typeof data.made == "string" ? data.made : null,
        activate: data && typeof data.activate == "string" ? data.activate : null,
        distrib: data && typeof data.distrib == "string" ? data.distrib : null,
        name: data && typeof data.name == "string" ? data.name : null,
        errors: data && typeof data.errors == "number" ? data.errors : 0,
      }
      this.schedules = null
  
      Object.seal(this._meta)
    }
    get name() {
      return this._meta.name
    }
    get address() {
      return this._meta.address
    }
    set name(newValue) {
      if (typeof newValue === "string") this._meta.name = newValue
    }
    get data() {
      let data = Object.assign({ id: this.id }, this._meta)
      data.schedules = null
      return data
    }
    get options() {
      return {
        manufacturer: this._meta.manufacturer,
        firmware: this._meta.firmware,
        num: this._meta.num,
        name: this._meta.name,
      }
    }
    setOptions(data) {
      this._meta.manufacturer = data && typeof data.manufacturer == "string" ? data.manufacturer : null
      this._meta.firmware = data && typeof data.firmware == "string" ? data.firmware : null
      this._meta.num = data && typeof parseInt(data.num) == "number" ? parseInt(data.num) : null
      this._meta.name = data && typeof data.name == "string" ? data.name : null
    }
    get itemData() {
      return {
        id: this.id,
        adress: this.adress,
        name: this._meta.name,
        date: this._meta.date_made,
        isError: this.isError,
        errors: this._meta.errors,
      }
    }
    get isError() {
      return typeof this._meta.errors == "number" && this._meta.errors > 0
    }
    setData(data) {
      if (typeof data.name === "string") this._meta.name = data.name
      if (typeof data.num === "number") this._meta.num = data.num
      if (typeof data.date_made === "string") this._meta.date_made = data.date_made
      if (typeof data.date_distrib === "string") this._meta.date_distrib = data.date_distrib
      if (typeof data.date_activate === "string") this._meta.date_activate = data.date_activate
      if (typeof data.delete === "number") this._meta.delete = data.delete
      if (typeof data.errors === "number") this._meta.errors = data.errors
      if (typeof data.firmware === "string") this._meta.firmware = data.firmware
      if (typeof data.manufacturer === "string") this._meta.manufacturer = data.manufacturer
      if (typeof data.logo === "string") this._meta.logo = data.logo
      if (typeof data.owner === "number") this._meta.owner = data.owner
    }
  }
  