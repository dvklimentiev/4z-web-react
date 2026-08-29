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
        label: 'Профиль пользователя',
        action: 'profile',
      }),
      new NavigationDrawerItem({
        label: 'Настройки приложения',
        action: 'application',
      }),
      new NavigationDrawerItem({
        label: 'Обратная связь',
        action: 'feedback',
      }),
      new NavigationDrawerItem({
        label: 'О приложении',
        action: 'about',
        path: '/about',
      }),
      new NavigationDrawerItem({
        label: 'Выйти',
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
