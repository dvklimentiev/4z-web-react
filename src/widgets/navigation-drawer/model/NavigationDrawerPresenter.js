export class NavigationDrawerPresenter {
  constructor({ manager, remoteAPI, navigate, onAction }) {
    this.manager = manager
    this.remoteAPI = remoteAPI
    this.navigate = navigate
    this.onAction = onAction
  }

  close() {
    this.manager.close()
  }

  toggle() {
    this.manager.toggle()
  }

  getDrawerItems() {
    return this.manager.getItems()
  }

  getAccountViewModel() {
    return this.manager.getAccount()
  }

  async handleItemClick(item) {
    if (item.action === 'logout') {
      await this.logout()
      return
    }

    if (typeof item.path === 'string' && item.path) {
      this.navigate(item.path)
      this.manager.close()
      return
    }

    this.onAction?.(item.action)
    this.manager.close()
  }

  async logout() {
    const authData = this.manager.getAuthData()
    const uId = authData?.user?.uId

    try {
      if (uId) {
        await this.remoteAPI.signOut(uId)
      }
    } finally {
      if (authData?.login) {
        this.manager.markLoggedOut(authData.login)
      }

      this.manager.clearAuthData()
      this.manager.close()
      this.navigate('/auth', { replace: true })
    }
  }
}
