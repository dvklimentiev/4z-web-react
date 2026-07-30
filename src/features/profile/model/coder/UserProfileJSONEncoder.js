import UserProfile from '../data/UserProfile'

export default class UserProfileJSONEncoder {
  static default(profile) {
    if (!(profile instanceof UserProfile)) {
      throw new Error('Profile must be a UserProfile.')
    }

    return {
      name: profile.name.trim(),
      job: profile.job.trim(),
      phone: profile.phone.trim(),
      avatar: profile.avatar,
    }
  }
}
