function createUserChangeData(profile) {
  return {
    name: profile.name.trim(),
    job: profile.job.trim(),
    email: profile.email,
    phone: profile.phone.trim(),
    avatar: profile.avatar,
  }
}

export default class UserProfileFormPresenter {
  constructor({
    manager,
    profileManager,
    avatarProcessor,
    onUserChange,
    onResult,
  } = {}) {
    if (
      !manager ||
      typeof manager.getState !== 'function' ||
      typeof manager.getProfile !== 'function' ||
      typeof manager.getSavedProfile !== 'function' ||
      typeof manager.setField !== 'function' ||
      typeof manager.startSaving !== 'function' ||
      typeof manager.finishSaving !== 'function' ||
      typeof manager.failSaving !== 'function' ||
      typeof manager.startAvatarProcessing !== 'function' ||
      typeof manager.finishAvatarProcessing !== 'function' ||
      typeof manager.failAvatarProcessing !== 'function' ||
      typeof manager.removeAvatar !== 'function' ||
      typeof manager.togglePasswordForm !== 'function' ||
      typeof manager.closePasswordForm !== 'function'
    ) {
      throw new Error('Invalid user profile form manager.')
    }

    if (!profileManager || typeof profileManager.updateUser !== 'function') {
      throw new Error('Invalid profile manager.')
    }

    if (!avatarProcessor || typeof avatarProcessor.process !== 'function') {
      throw new Error('Invalid avatar image processor.')
    }

    this.manager = manager
    this.profileManager = profileManager
    this.avatarProcessor = avatarProcessor

    this.onUserChange = typeof onUserChange === 'function' ? onUserChange : null

    this.onResult = typeof onResult === 'function' ? onResult : null
  }

  changeField(field, value) {
    this.manager.setField(field, value)
  }

  async save() {
    if (this.manager.getState().isSaving) {
      return null
    }

    this.manager.startSaving()

    try {
      const profile = await this.profileManager.updateUser(
        this.manager.getProfile(),
        this.manager.getSavedProfile(),
      )

      this.manager.finishSaving()

      this.onUserChange?.(createUserChangeData(profile))

      this.onResult?.({
        type: 'success',
      })

      return profile
    } catch (error) {
      this.manager.failSaving()

      this.onResult?.({
        type: 'error',
        code: typeof error?.code === 'string' ? error.code : 'userSave',
        message: error instanceof Error ? error.message : '',
      })

      return null
    }
  }

  async changeAvatar(file) {
    if (!file) {
      return null
    }

    if (this.manager.getState().isAvatarProcessing) {
      return null
    }

    this.manager.startAvatarProcessing()

    try {
      const avatar = await this.avatarProcessor.process(file)

      this.manager.finishAvatarProcessing(avatar)

      return avatar
    } catch (error) {
      this.manager.failAvatarProcessing()

      this.onResult?.({
        type: 'error',
        code: typeof error?.code === 'string' ? error.code : 'avatar',
        message: error instanceof Error ? error.message : '',
      })

      return null
    }
  }

  removeAvatar() {
    if (this.manager.getState().isAvatarProcessing) {
      return
    }

    this.manager.removeAvatar()
  }

  togglePasswordForm() {
    return this.manager.togglePasswordForm()
  }

  closePasswordForm() {
    this.manager.closePasswordForm()
  }

  getInitials() {
    const { name } = this.manager.getState().profile

    return name.trim().charAt(0).toUpperCase() || 'U'
  }
}
