const dateFormatter = new Intl.DateTimeFormat('ru-RU')

const numberFormatter = new Intl.NumberFormat('ru-RU')

function getErrorMessage(error) {
  if (error instanceof Error && error.message.trim()) {
    return error.message
  }

  return 'Не удалось загрузить сведения о лицензиях.'
}

function formatDate(value) {
  if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
    return 'Не указано'
  }

  return dateFormatter.format(value)
}

function formatDays(value) {
  if (!Number.isFinite(value)) {
    return 'Не указано'
  }

  return numberFormatter.format(value)
}

function getTypeLabel(license) {
  if (license.isProfessional) {
    return 'Профессиональная версия'
  }

  return license.type || 'Не указан'
}

function getStatusViewModel(license) {
  if (license.state === 1) {
    return {
      status: 'active',
      statusLabel: 'Активна',
    }
  }

  return {
    status: 'pending',
    statusLabel: 'Ожидает активации',
  }
}

function createLicenseViewModel(license) {
  const statusViewModel = getStatusViewModel(license)

  return Object.freeze({
    id: license.id,
    name: license.name || 'Профессиональная версия',
    type: license.type,
    typeLabel: getTypeLabel(license),
    status: statusViewModel.status,
    statusLabel: statusViewModel.statusLabel,
    expiresAtLabel: formatDate(license.expiresAt),
    daysRemainingLabel: formatDays(license.daysRemaining),
  })
}

export default class AboutPresenter {
  constructor({ manager, stateManager, unitId } = {}) {
    if (!manager || typeof manager.getCurrentLicenses !== 'function') {
      throw new Error('Invalid about manager.')
    }

    if (
      !stateManager ||
      typeof stateManager.getState !== 'function' ||
      typeof stateManager.startLoading !== 'function' ||
      typeof stateManager.finishLoading !== 'function' ||
      typeof stateManager.failLoading !== 'function'
    ) {
      throw new Error('Invalid about state manager.')
    }

    this.manager = manager
    this.stateManager = stateManager
    this.unitId = unitId

    this.isInitialized = false
    this.requestId = 0
  }

  async initialize() {
    if (this.isInitialized) {
      return this.stateManager.getState().licenses
    }

    this.isInitialized = true

    return this.reload()
  }

  async reload() {
    const requestId = ++this.requestId

    this.stateManager.startLoading()

    try {
      const licenses = await this.manager.getCurrentLicenses(this.unitId)

      if (requestId !== this.requestId) {
        return null
      }

      const licenseViewModels = licenses.map((license) =>
        createLicenseViewModel(license),
      )

      this.stateManager.finishLoading(licenseViewModels)

      return licenseViewModels
    } catch (error) {
      if (requestId !== this.requestId) {
        return null
      }

      this.stateManager.failLoading(getErrorMessage(error))

      return null
    }
  }
}
