import { getSensorId, getUserId } from '../model/equipmentHelpers'

export const ownedOptions = [
  {
    value: 'all',
    labelKey: 'adminEquipment.filters.allActivationStates',
  },
  {
    value: 'owned',
    labelKey: 'adminEquipment.filters.activated',
  },
  {
    value: 'unowned',
    labelKey: 'adminEquipment.filters.notActivated',
  },
]

export const eventLevelOptions = [
  {
    value: 'all',
    labelKey: 'adminEquipment.events.levels.all',
  },
  {
    value: 'info',
    labelKey: 'adminEquipment.events.levels.info',
  },
  {
    value: 'warn',
    labelKey: 'adminEquipment.events.levels.warning',
  },
  {
    value: 'error',
    labelKey: 'adminEquipment.events.levels.error',
  },
]

export const eventTypeOptions = [
  {
    value: 'all',
    labelKey: 'adminEquipment.events.types.all',
  },
  {
    value: 'equipment.onLaunch',
    labelKey: 'adminEquipment.events.types.launch',
  },
  {
    value: 'equipment.onStart',
    labelKey: 'adminEquipment.events.types.start',
  },
  {
    value: 'equipment.onStop',
    labelKey: 'adminEquipment.events.types.stop',
  },
  {
    value: 'equipment.onError',
    labelKey: 'adminEquipment.events.types.error',
  },
  {
    value: 'equipment.unSubscribed',
    labelKey: 'adminEquipment.events.types.connectionLost',
  },
  {
    value: 'equipment.onSubscribe',
    labelKey: 'adminEquipment.events.types.connectionEstablished',
  },
  {
    value: 'equipment.changeOptions',
    labelKey: 'adminEquipment.events.types.optionsChanged',
  },
]

const ADMIN_EQUIPMENT_ERROR_KEYS = {
  adminEquipmentAction: 'adminEquipment.errors.action',
  adminEquipmentLoad: 'adminEquipment.errors.load',
  adminEquipmentModelsLoad: 'adminEquipment.errors.modelsLoad',
  adminEquipmentDetailLoad: 'adminEquipment.errors.detailLoad',
  adminEquipmentEventsLoad: 'adminEquipment.errors.eventsLoad',
  adminEquipmentCertificatesLoad: 'adminEquipment.errors.certificatesLoad',
  adminEquipmentPermissionsLoad: 'adminEquipment.errors.permissionsLoad',
  adminEquipmentSensorsLoad: 'adminEquipment.errors.sensorsLoad',
  adminEquipmentPermissionRemove: 'adminEquipment.errors.permissionRemove',
  adminEquipmentPairingLoad: 'adminEquipment.errors.pairingLoad',
  adminEquipmentPairingRemove: 'adminEquipment.errors.pairingRemove',
  adminEquipmentCheck: 'adminEquipment.errors.check',
  adminEquipmentCreate: 'adminEquipment.errors.create',
  adminEquipmentOptionsSave: 'adminEquipment.errors.optionsSave',
  adminEquipmentStatusChange: 'adminEquipment.errors.statusChange',
  adminEquipmentRemove: 'adminEquipment.errors.remove',
  adminEquipmentPermissionsAdd: 'adminEquipment.errors.permissionsAdd',
  adminEquipmentPairingSave: 'adminEquipment.errors.pairingSave',
  adminEquipmentOrganizationNotFound:
    'adminEquipment.validation.organizationNotFound',
  adminEquipmentEquipmentOrganizationNotFound:
    'adminEquipment.validation.equipmentOrganizationNotFound',
  adminEquipmentSerialNumberRequired:
    'adminEquipment.validation.serialNumberRequired',
  adminEquipmentModelRequired: 'adminEquipment.validation.modelRequired',
  adminEquipmentManufactureDateRequired:
    'adminEquipment.validation.manufactureDateRequired',
}

export function getAdminEquipmentErrorText(error, fallbackCode, t) {
  if (!error) {
    return ''
  }

  if (typeof error === 'string') {
    return error
  }

  return (
    error.message ||
    t(
      ADMIN_EQUIPMENT_ERROR_KEYS[error.code] ||
        ADMIN_EQUIPMENT_ERROR_KEYS[fallbackCode] ||
        ADMIN_EQUIPMENT_ERROR_KEYS.adminEquipmentAction,
    )
  )
}

export function formatDateTime(value, intlLocale) {
  if (!value) return '-'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat(intlLocale, {
    dateStyle: 'short',
    timeStyle: 'medium',
  }).format(date)
}

export function getEventTypeLabel(type, t) {
  const option = eventTypeOptions.find((item) => item.value === type)

  return option ? t(option.labelKey) : type || '-'
}

export function getEventLevelLabel(level, t) {
  const option = eventLevelOptions.find((item) => item.value === level)

  return option ? t(option.labelKey) : level || '-'
}

export function formatValue(value) {
  if (value === null || value === undefined || value === '') {
    return '-'
  }

  return String(value)
}

export function formatDate(value, intlLocale) {
  if (!value) {
    return '-'
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  return new Intl.DateTimeFormat(intlLocale).format(date)
}

export function formatSensorName(sensor, t) {
  return (
    sensor?.name ||
    sensor?.address ||
    t('adminEquipment.fallbacks.sensor', {
      id: getSensorId(sensor),
    })
  )
}

export function formatUserName(user, t) {
  return (
    user?.name ||
    user?.email ||
    user?.phone ||
    t('adminEquipment.fallbacks.user', {
      id: getUserId(user),
    })
  )
}
