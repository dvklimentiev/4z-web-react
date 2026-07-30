import UserProfileFormState from './UserProfileFormState'

const EDITABLE_FIELDS = new Set(['name', 'job', 'phone'])

function copyProfileValues(target, source) {
  target.id = source.id

  target.name = source.name
  target.job = source.job
  target.email = source.email
  target.phone = source.phone
  target.avatar = source.avatar

  target.roles = [...source.roles]
  target.admin = source.admin
}

export default class UserProfileFormManager {
  constructor(profile) {
    this.state = new UserProfileFormState(profile)

    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    const profile = this.state.profile

    return {
      profile: {
        id: profile.id,
        name: profile.name,
        job: profile.job,
        email: profile.email,
        phone: profile.phone,
        avatar: profile.avatar,
      },

      isSaving: this.state.isSaving,

      isAvatarProcessing: this.state.isAvatarProcessing,

      isPasswordOpen: this.state.isPasswordOpen,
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

  getProfile() {
    return this.state.profile
  }

  getSavedProfile() {
    return this.state.savedProfile
  }

  commit() {
    this.snapshot = this.createSnapshot()
    this.listeners.forEach((listener) => listener())
  }

  setField(field, value) {
    if (!EDITABLE_FIELDS.has(field)) {
      throw new Error(`Profile field cannot be changed: ${field}`)
    }

    this.state.profile[field] = typeof value === 'string' ? value : ''

    this.commit()
  }

  startSaving() {
    this.state.isSaving = true
    this.commit()
  }

  finishSaving() {
    copyProfileValues(this.state.savedProfile, this.state.profile)

    this.state.isSaving = false
    this.commit()
  }

  failSaving() {
    this.state.isSaving = false
    this.commit()
  }

  startAvatarProcessing() {
    this.state.isAvatarProcessing = true
    this.commit()
  }

  finishAvatarProcessing(avatar) {
    if (typeof avatar !== 'string') {
      throw new Error('Avatar must be a string.')
    }

    this.state.profile.avatar = avatar
    this.state.isAvatarProcessing = false
    this.commit()
  }

  failAvatarProcessing() {
    this.state.isAvatarProcessing = false
    this.commit()
  }

  removeAvatar() {
    this.state.profile.avatar = ''
    this.commit()
  }

  togglePasswordForm() {
    this.state.isPasswordOpen = !this.state.isPasswordOpen

    this.commit()

    return this.state.isPasswordOpen
  }

  closePasswordForm() {
    this.state.isPasswordOpen = false
    this.commit()
  }
}
