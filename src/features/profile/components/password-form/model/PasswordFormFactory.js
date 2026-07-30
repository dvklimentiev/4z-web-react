import PasswordFormPresenter from '../presenter/PasswordFormPresenter'
import PasswordFormManager from './PasswordFormManager'

export default class PasswordFormFactory {
  static create({ profileManager, userId, onSuccess, onResult } = {}) {
    const manager = new PasswordFormManager()

    const presenter = new PasswordFormPresenter({
      manager,
      profileManager,
      userId,
      onSuccess,
      onResult,
    })

    return {
      manager,
      presenter,
    }
  }
}
