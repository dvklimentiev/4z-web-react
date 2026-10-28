export function createSensorForm() {
  return {
    address: '',
    id: '',
    num: '',
    name: '',
    manufacturer: '',
    firmware: '',
    date_made: '',
    date_distrib: '',
  }
}

export function createOptionsForm(sensor = {}) {
  return {
    num: sensor.num || '',
    name: sensor.name || '',
    manufacturer: sensor.manufacturer || '',
    firmware: sensor.firmware || '',
  }
}

export function formatDateForServer(value) {
  return value ? `${value} 00:00:00` : null
}

export function isSensorPaired(sensor) {
  return (
    Number(sensor?.owner) > 0 ||
    Number(sensor?.device) > 0 ||
    Number(sensor?.permission) > 0
  )
}
