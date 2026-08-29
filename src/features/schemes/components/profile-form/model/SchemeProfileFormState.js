export default class SchemeProfileFormState {
  constructor(profile = {}) {
    this.name = typeof profile.name === 'string' ? profile.name : ''

    this.description =
      typeof profile.description === 'string' ? profile.description : ''

    this.isSaving = false
    this.error = null

    Object.seal(this)
  }
}
