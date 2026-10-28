const ownedOptions = [
  { value: 'all', labelKey: 'adminSensors.filters.all' },
  { value: 'owned', labelKey: 'adminSensors.filters.paired' },
  { value: 'unowned', labelKey: 'adminSensors.filters.unpaired' },
]

const tabs = [
  { id: 'overview', labelKey: 'adminSensors.tabs.overview' },
  { id: 'options', labelKey: 'adminSensors.tabs.options' },
  { id: 'parameters', labelKey: 'adminSensors.tabs.parameters' },
  { id: 'events', labelKey: 'adminSensors.tabs.events' },
  { id: 'paired', labelKey: 'adminSensors.tabs.paired' },
]

function formatValue(value) {
  if (value === null || value === undefined || value === '') return '-'
  return String(value)
}

function formatDate(value, intlLocale) {
  if (!value) return '-'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat(intlLocale).format(date)
}

function formatDateTime(value, intlLocale) {
  if (!value) return '-'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat(intlLocale, {
    dateStyle: 'short',
    timeStyle: 'medium',
  }).format(date)
}

const ADMIN_SENSORS_ERROR_KEYS = {
  action: 'adminSensors.errors.action',
  load: 'adminSensors.errors.load',
  detailLoad: 'adminSensors.errors.detailLoad',
  check: 'adminSensors.errors.check',
  create: 'adminSensors.errors.create',
  save: 'adminSensors.errors.save',
  remove: 'adminSensors.errors.remove',
  parametersLoad: 'adminSensors.errors.parametersLoad',
  eventsLoad: 'adminSensors.errors.eventsLoad',
  pairedLoad: 'adminSensors.errors.pairedLoad',
  addressRequired: 'adminSensors.validation.addressRequired',
}

function getAdminSensorsErrorText(error, t, fallbackCode = 'action') {
  if (!error) {
    return ''
  }

  return (
    error.message ||
    t(
      ADMIN_SENSORS_ERROR_KEYS[error.code] ||
        ADMIN_SENSORS_ERROR_KEYS[fallbackCode] ||
        ADMIN_SENSORS_ERROR_KEYS.action,
    )
  )
}

export {
  ownedOptions,
  tabs,
  formatValue,
  formatDate,
  formatDateTime,
  getAdminSensorsErrorText,
}
