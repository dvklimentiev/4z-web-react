export default class NavigationDrawerItem {
  constructor({ label, action }) {
    this.label = label
    this.action = action

    Object.seal(this)
  }
}
