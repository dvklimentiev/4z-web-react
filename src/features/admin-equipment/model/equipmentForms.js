export function createEquipmentForm() {
  return {
    uid: '',
    model: 'all',
    date_made: '',
    date_distrib: '',
  }
}

export function createOptionsForm(equipment = {}) {
  return {
    name: equipment.name ?? '',
    description: equipment.description ?? '',
    location: equipment.location ?? '',
  }
}

export function createEventFilters() {
  return {
    level: 'all',
    type: 'all',
    dateStart: '',
    dateFinish: '',
  }
}

export function formatDateForServer(value) {
  return value ? `${value} 00:00:00` : null
}
