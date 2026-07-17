import Sensor from '../data/Sensor'

function numberOrNull(value) {
  const number = Number(value)

  return Number.isFinite(number) ? number : null
}

export default class SensorJSONDecoder {
  static parse(data) {
    const sensor = new Sensor()

    sensor.id = numberOrNull(data?.id)
    sensor.ownerId = numberOrNull(data?.owner)
    sensor.address = data?.address ?? ''
    sensor.manufacturer = data?.manufacturer ?? ''
    sensor.firmware = data?.firmware ?? ''
    sensor.logo = data?.logo ?? ''
    sensor.number = numberOrNull(data?.num)
    sensor.equipmentId = numberOrNull(data?.device)
    sensor.uin = data?.uin ?? ''
    sensor.permission = data?.permission ?? null
    sensor.dateMade = data?.made ?? data?.date_made ?? null
    sensor.dateActivated = data?.activate ?? data?.date_activate ?? null
    sensor.dateDistributed = data?.distrib ?? data?.date_distrib ?? null
    sensor.name = data?.name ?? ''
    sensor.errors = Number(data?.errors ?? 0)

    return sensor
  }
}
