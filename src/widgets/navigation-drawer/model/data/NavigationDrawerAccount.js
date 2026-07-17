export default class NavigationDrawerAccount {
  constructor() {
    this.userName = null
    this.userEmail = null
    this.userAvatar = null
    this.userInitial = null

    Object.seal(this)
  }
}
