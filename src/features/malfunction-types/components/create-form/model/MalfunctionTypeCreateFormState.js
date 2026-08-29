export function createInitialMalfunctionTypeForm() {
  return {
    name: '',
    description: '',
    level: '',
  }
}

export default class MalfunctionTypeCreateFormState {
  constructor() {
    this.form = createInitialMalfunctionTypeForm()
    this.isSending = false
    this.submitError = null
    this.isLoading = false
    this.loadError = null

    Object.seal(this)
  }
}
