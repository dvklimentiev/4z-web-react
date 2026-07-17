import NavigationDrawerAccount from '../data/NavigationDrawerAccount'

export default class NavigationDrawerAccountDecoder {
  static parse(authData) {
    const account = new NavigationDrawerAccount()

    const userName =
      authData?.user?.name ||
      authData?.user?.login ||
      authData?.login ||
      'Пользователь'

    account.userName = userName
    account.userEmail =
      authData?.user?.email || authData?.user?.mail || authData?.login || ''
    account.userAvatar = authData?.user?.avatar
    account.userInitial = userName.trim().charAt(0).toUpperCase() || 'U'

    return account
  }
}
