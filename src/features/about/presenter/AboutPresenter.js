function createLicenseViewModel(license) {
  return Object.freeze({
    id: license.id,
    name: license.name,
    type: license.type,
    isProfessional: license.isProfessional,
    status: license.state === 1 ? 'active' : 'pending',
    expiresAt: license.expiresAt,
    daysRemaining: license.daysRemaining,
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

      this.stateManager.failLoading(error)

      return null
    }
  }
}
