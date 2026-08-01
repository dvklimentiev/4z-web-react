export default class NavigationDrawerItem {
  constructor({ label, action, path = null }) {
    this.label = label
    this.action = action
    this.path = path

    Object.seal(this)
  }
}
