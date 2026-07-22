function getErrorMessage(error, fallback) {
  return error instanceof Error ? error.message : fallback
}

export default class PasswordFormPresenter {
  constructor({ manager, profileManager, userId, onSuccess, onResult } = {}) {
    if (
      !manager ||
      typeof manager.getState !== 'function' ||
      typeof manager.setPassword !== 'function' ||
      typeof manager.setRepeatedPassword !== 'function' ||
      typeof manager.togglePasswordVisibility !== 'function' ||
      typeof manager.toggleRepeatedPasswordVisibility !== 'function' ||
      typeof manager.startSaving !== 'function' ||
      typeof manager.finishSaving !== 'function' ||
      typeof manager.failSaving !== 'function' ||
      typeof manager.reset !== 'function'
    ) {
      throw new Error('Invalid password form manager.')
    }

    if (
      !profileManager ||
      typeof profileManager.changePassword !== 'function'
    ) {
      throw new Error('Invalid profile manager.')
    }

    this.manager = manager
    this.profileManager = profileManager
    this.userId = userId

    this.onSuccess = typeof onSuccess === 'function' ? onSuccess : null

    this.onResult = typeof onResult === 'function' ? onResult : null
  }

  changePassword(password) {
    this.manager.setPassword(password)
  }

  changeRepeatedPassword(password) {
    this.manager.setRepeatedPassword(password)
  }

  togglePasswordVisibility() {
    return this.manager.togglePasswordVisibility()
  }

  toggleRepeatedPasswordVisibility() {
    return this.manager.toggleRepeatedPasswordVisibility()
  }

  async submit() {
    const state = this.manager.getState()

    if (state.isSaving) {
      return false
    }

    if (!state.password) {
      this.onResult?.({
        type: 'error',
        message: 'Введите новый пароль.',
      })

      return false
    }

    if (state.password !== state.repeatedPassword) {
      this.onResult?.({
        type: 'error',
        message: 'Пароли не совпадают.',
      })

      return false
    }

    this.manager.startSaving()

    try {
      await this.profileManager.changePassword(this.userId, state.password)

      this.manager.finishSaving()
      this.onSuccess?.()

      this.onResult?.({
        type: 'success',
      })

      return true
    } catch (error) {
      this.manager.failSaving()

      this.onResult?.({
        type: 'error',
        message: getErrorMessage(error, 'Не удалось изменить пароль.'),
      })

      return false
    }
  }

  reset() {
    this.manager.reset()
  }
}
