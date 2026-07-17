'use strict'
import FeedbackSensor from '../data/FeedbackSensor'

export default class FeedbackSensorJSONDecoder {
  static parse(o) {
    let sensor = new FeedbackSensor()
    if (!(o instanceof Object)) throw new Error('Illigal attribute type')
    sensor.id = typeof o?.id == 'number' ? o.id : null
    sensor.name = typeof o?.name == 'string' ? o.name : null
    sensor.manufacturer =
      typeof o?.manufacturer == 'string' ? o.manufacturer : null
    sensor.description =
      typeof o?.description == 'string' ? o.description : null
    return sensor
  }
}
