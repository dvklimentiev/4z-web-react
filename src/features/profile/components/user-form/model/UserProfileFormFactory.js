import UserProfileJSONDecoder from '../../../model/coder/UserProfileJSONDecoder'
import ProfileManager from '../../../model/manager'
import ProfileRemoteAPI from '../../../model/remoteAPI'
import UserProfileFormPresenter from '../presenter/UserProfileFormPresenter'
import AvatarImageProcessor from '../ui/AvatarImageProcessor'
import UserProfileFormManager from './UserProfileFormManager'

export default class UserProfileFormFactory {
  static create({
    connector,
    user,
    onUserChange,
    onResult,
    avatarProcessor = new AvatarImageProcessor(),
  } = {}) {
    const profile = UserProfileJSONDecoder.parse(user)

    const profileManager = new ProfileManager(new ProfileRemoteAPI(connector))

    const manager = new UserProfileFormManager(profile)

    const presenter = new UserProfileFormPresenter({
      manager,
      profileManager,
      avatarProcessor,
      onUserChange,
      onResult,
    })

    return {
      profile,
      manager,
      presenter,
      profileManager,
      avatarProcessor,
    }
  }
}
