import UserProfile from '../../../model/data/UserProfile'

function cloneProfile(source) {
  if (!(source instanceof UserProfile)) {
    throw new Error('Profile must be a UserProfile.')
  }

  const profile = new UserProfile()

  profile.id = source.id

  profile.name = source.name
  profile.job = source.job
  profile.email = source.email
  profile.phone = source.phone
  profile.avatar = source.avatar

  profile.roles = [...source.roles]
  profile.admin = source.admin

  return profile
}

export default class UserProfileFormState {
  constructor(profile) {
    this.profile = cloneProfile(profile)
    this.savedProfile = cloneProfile(profile)

    this.isSaving = false
    this.isAvatarProcessing = false
    this.isPasswordOpen = false

    Object.seal(this)
  }
}
