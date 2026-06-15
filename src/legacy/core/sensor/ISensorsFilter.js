export default class ISensorsFilter {
  constructor() {
    this.id = null
    this.owned = null
    this.dateStart = null
    this.dateFinish = null
    this.search = null
    this.sort = null
    this.page = 0

    Object.seal(this)
  }
  
  set data(_data) {
    if (_data.id) this.id = _data.id
    else this.id = null
    if (typeof _data.dateStart === 'string') this.dateStart = _data.dateStart
    else this.dateStart = null
    if (typeof _data.dateFinish == 'string') this.dateFinish = _data.dateFinish
    else this.dateFinish = null
    if (typeof _data.owned === "string") {
      switch (_data.owned) {
        case "all":
          this.owned = null
          break
        case "owned":
          this.owned = 1
          break
        case "unowned":
          this.owned = 0
          break
      }
    } else {
      this.owned = null
    }
    if (typeof _data.page == "number") this.page = _data.page
    else this.page = 0
  }
  get data() {
    return {
      owned: this.owned,
      dateStart: this.dateStart,
      dateFinish: this.dateFinish,
      search: this.search,
      sort: this.sort,
      page: this.page
    }
  }
}