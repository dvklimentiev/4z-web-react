export default class CameraProfileFormState {
  constructor(isEditing) {
    this.form = {
      name: '',
      ip: '',
      port: '554',
      path: '/stream1',
      login: '',
      password: '',
      description: '',
      enabled: true,
    }

    this.isLoading = isEditing
    this.isReady = !isEditing
    this.isSaving = false
    this.loadError = null
    this.submitError = null

    Object.seal(this)
  }
}
