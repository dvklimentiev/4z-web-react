import UserProfile from '../../../model/data/UserProfile'

export default class ProfileModalState {
  constructor(userProfile) {
    if (!(userProfile instanceof UserProfile)) {
      throw new Error('Profile must be a UserProfile.')
    }

    this.activeTab = 'user'
    this.isAdmin = userProfile.isAdmin
    this.result = null

    Object.seal(this)
  }
}
