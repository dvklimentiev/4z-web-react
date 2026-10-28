export default class NavigationDrawerItem {
  constructor({ labelKey, action, path = null }) {
    this.labelKey = labelKey
    this.action = action
    this.path = path

    Object.seal(this)
  }
}
