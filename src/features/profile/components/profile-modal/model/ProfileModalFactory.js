import UserProfileJSONDecoder from '../../../model/coder/UserProfileJSONDecoder'
import ProfileModalPresenter from '../presenter/ProfileModalPresenter'
import ProfileModalManager from './ProfileModalManager'

export default class ProfileModalFactory {
  static create({ user } = {}) {
    const userProfile = UserProfileJSONDecoder.parse(user)

    const manager = new ProfileModalManager(userProfile)

    const presenter = new ProfileModalPresenter({
      manager,
    })

    return {
      userProfile,
      manager,
      presenter,
    }
  }
}
