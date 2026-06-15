export default class IEventLogFilter {
    constructor(filter) {
      this.id = filter && typeof filter.id == "number" ? filter.id : null
      this.source_type = filter && typeof filter.source_type == "number" ? filter.source_type : null
      this.type = filter && typeof filter.type == "string" ? filter.type : null
      this.level = filter && typeof filter.level == "string" ? filter.level : null
      this.dateStart = filter && typeof filter.dateStart == "string" ? filter.dateStart : null
      this.dateFinish = filter && typeof filter.dateFinish == "string" ? filter.dateFinish : null
      this.qos = filter && typeof filter.qos == "string" ? filter.qos : 0
      this.page = filter && typeof filter.page == "string" ? filter.page : 0
  
      Object.seal(this)
    }
    set data(_data) {
      if (!(_data instanceof Object)) return
      if (typeof _data.dateStart === 'string') this.dateStart = _data.dateStart
      else this.dateStart = null
      if (typeof _data.dateFinish == 'string') this.dateFinish = _data.dateFinish
      else this.dateFinish = null
      this.source_type = typeof _data.source_type == "number" ? _data.source_type : null
  
      if (typeof _data.type == "string") {
        switch (_data.type) {
          case "all":
            this.type = null
            break
          default:
            this.type = _data.type
            break
        }
      } else {
        this.type = null
      }
  
      if (typeof _data.level == "string") {
        switch (_data.level) {
          case "all":
            this.level = null
            break
          default:
            this.level = _data.level
            break
        }
      } else {
        this.level = null
      }
  
      this.qos = _data && typeof _data.qos == "number" ? _data.qos : 0
  
      if (typeof _data.page == "number") this.page = _data.page
      else this.page = 0
    }
  }