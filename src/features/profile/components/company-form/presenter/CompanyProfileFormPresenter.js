function getErrorMessage(error, fallback) {
  return error instanceof Error ? error.message : fallback
}

function createUnitChangeData(profile) {
  return {
    id: profile.id,

    name: profile.name,
    fullname: profile.fullName,

    inn: profile.inn,
    kpp: profile.kpp,
    ogrn: profile.ogrn,

    email: profile.email,
    phone1: profile.phone,
    realaddress: profile.address,
    contact_name: profile.contactName,
    web: profile.website,
    comment: profile.comment,
  }
}

export default class CompanyProfileFormPresenter {
  constructor({
    manager,
    profileManager,
    companyId,
    onUnitChange,
    onResult,
  } = {}) {
    if (
      !manager ||
      typeof manager.getState !== 'function' ||
      typeof manager.getProfile !== 'function' ||
      typeof manager.setField !== 'function' ||
      typeof manager.startLoading !== 'function' ||
      typeof manager.finishLoading !== 'function' ||
      typeof manager.failLoading !== 'function' ||
      typeof manager.startSaving !== 'function' ||
      typeof manager.finishSaving !== 'function' ||
      typeof manager.failSaving !== 'function'
    ) {
      throw new Error('Invalid company profile form manager.')
    }

    if (
      !profileManager ||
      typeof profileManager.getCompany !== 'function' ||
      typeof profileManager.updateCompany !== 'function'
    ) {
      throw new Error('Invalid profile manager.')
    }

    this.manager = manager
    this.profileManager = profileManager
    this.companyId = companyId

    this.onUnitChange = typeof onUnitChange === 'function' ? onUnitChange : null

    this.onResult = typeof onResult === 'function' ? onResult : null

    this.isInitialized = false
    this.requestId = 0
  }

  initialize() {
    if (this.isInitialized) {
      return
    }

    this.isInitialized = true
    return this.load()
  }

  async load() {
    const requestId = ++this.requestId

    this.manager.startLoading()

    try {
      const profile = await this.profileManager.getCompany(this.companyId)

      if (requestId !== this.requestId) {
        return null
      }

      this.manager.finishLoading(profile)

      return profile
    } catch (error) {
      if (requestId !== this.requestId) {
        return null
      }

      this.manager.failLoading(error)

      return null
    }
  }

  changeField(field, value) {
    this.manager.setField(field, value)
  }

  async save() {
    const state = this.manager.getState()

    if (state.isLoading || state.isSaving) {
      return null
    }

    this.manager.startSaving()

    try {
      const savedProfile = await this.profileManager.updateCompany(
        this.manager.getProfile(),
      )

      this.manager.finishSaving(savedProfile)

      this.onUnitChange?.(createUnitChangeData(savedProfile))

      this.onResult?.({
        type: 'success',
      })

      return savedProfile
    } catch (error) {
      this.manager.failSaving()

      this.onResult?.({
        type: 'error',
        message: getErrorMessage(error, 'Не удалось сохранить организацию.'),
      })

      return null
    }
  }

  dispose() {
    this.requestId += 1
    this.isInitialized = false
  }
}
