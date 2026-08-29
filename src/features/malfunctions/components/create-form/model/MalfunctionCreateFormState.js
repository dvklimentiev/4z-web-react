export function createInitialMalfunctionForm() {
  return {
    type: '',
    name: '',
    description: '',
    level: '',
    date: '',
    state: 'DETECTED',
  }
}

export default class MalfunctionCreateFormState {
  constructor() {
    this.types = []
    this.form = createInitialMalfunctionForm()
    this.isTypesLoading = false
    this.isSending = false
    this.typesError = null
    this.submitError = null

    Object.seal(this)
  }
}
