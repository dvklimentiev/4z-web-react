export default class Feedback {
  constructor() {
    let bundle = this
    bundle.id = null
    bundle.date = null
    bundle.unit = null //*
    bundle.user = null //*
    bundle.equipment = null //*
    bundle.sensor = null //*
    bundle.level = null //*
    bundle.reason = null
    bundle.subject = null //*
    bundle.message = null //*
    bundle.state = null
  }
  get attributes() {
    const attributes = { ...this }
    delete attributes.id
    return attributes
  }
}
