import PasswordFormState from './PasswordFormState'

export default class PasswordFormManager {
  constructor() {
    this.state = new PasswordFormState()

    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      password: this.state.password,

      repeatedPassword: this.state.repeatedPassword,

      isPasswordShown: this.state.isPasswordShown,

      isRepeatedPasswordShown: this.state.isRepeatedPasswordShown,

      isSaving: this.state.isSaving,
    }
  }

  subscribe(listener) {
    this.listeners.add(listener)

    return () => {
      this.listeners.delete(listener)
    }
  }

  getState() {
    return this.snapshot
  }

  commit() {
    this.snapshot = this.createSnapshot()
    this.listeners.forEach((listener) => listener())
  }

  setPassword(password) {
    this.state.password = typeof password === 'string' ? password : ''

    this.commit()
  }

  setRepeatedPassword(password) {
    this.state.repeatedPassword = typeof password === 'string' ? password : ''

    this.commit()
  }

  togglePasswordVisibility() {
    this.state.isPasswordShown = !this.state.isPasswordShown

    this.commit()

    return this.state.isPasswordShown
  }

  toggleRepeatedPasswordVisibility() {
    this.state.isRepeatedPasswordShown = !this.state.isRepeatedPasswordShown

    this.commit()

    return this.state.isRepeatedPasswordShown
  }

  startSaving() {
    this.state.isSaving = true
    this.commit()
  }

  finishSaving() {
    this.state.password = ''
    this.state.repeatedPassword = ''

    this.state.isPasswordShown = false
    this.state.isRepeatedPasswordShown = false

    this.state.isSaving = false
    this.commit()
  }

  failSaving() {
    this.state.isSaving = false
    this.commit()
  }

  reset() {
    this.state.password = ''
    this.state.repeatedPassword = ''

    this.state.isPasswordShown = false
    this.state.isRepeatedPasswordShown = false

    this.state.isSaving = false
    this.commit()
  }
}
