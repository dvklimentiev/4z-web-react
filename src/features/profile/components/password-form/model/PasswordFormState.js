export default class PasswordFormState {
  constructor() {
    this.password = ''
    this.repeatedPassword = ''

    this.isPasswordShown = false
    this.isRepeatedPasswordShown = false

    this.isSaving = false

    Object.seal(this)
  }
}
