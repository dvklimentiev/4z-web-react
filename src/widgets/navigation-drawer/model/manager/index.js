import NavigationDrawerItem from '../data/NavigationDrawerItem'
import NavigationDrawerAccountDecoder from '../coder/NavigationDrawerAccountDecoder'

import NavigationDrawerState from '../data/NavigationDrawerState'

export default class NavigationDrawerManager {
  constructor(authStorage) {
    this.authStorage = authStorage
    this.state = new NavigationDrawerState()
    this.listeners = new Set()
  }

  subscribe(listener) {
    this.listeners.add(listener)

    return () => {
      this.listeners.delete(listener)
    }
  }

  notify() {
    this.listeners.forEach((listener) => listener())
  }

  isOpen() {
    return this.state.isOpen
  }

  open() {
    this.state.isOpen = true
    this.notify()
  }

  close() {
    this.state.isOpen = false
    this.notify()
  }

  toggle() {
    this.state.isOpen = !this.state.isOpen
    this.notify()
  }

  getItems() {
    return [
      new NavigationDrawerItem({
        labelKey: 'navigation.main.files',
        action: 'files',
        path: '/files',
      }),
      new NavigationDrawerItem({
        labelKey: 'navigation.drawer.applicationSettings',
        action: 'application',
      }),
      new NavigationDrawerItem({
        labelKey: 'navigation.drawer.feedback',
        action: 'feedback',
      }),
      new NavigationDrawerItem({
        labelKey: 'navigation.drawer.about',
        action: 'about',
        path: '/about',
      }),
      new NavigationDrawerItem({
        labelKey: 'navigation.drawer.logout',
        action: 'logout',
      }),
    ]
  }

  getAccount() {
    return NavigationDrawerAccountDecoder.parse(this.authStorage.getAuthData())
  }

  getAuthData() {
    return this.authStorage.getAuthData()
  }

  markLoggedOut(login) {
    this.authStorage.markLocalAccountLoggedOut(login)
  }

  clearAuthData() {
    this.authStorage.clearAuthData()
  }
}
