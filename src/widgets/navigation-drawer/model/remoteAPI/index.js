import { wsQuery } from '../../../../shared/api/wsClient'

export default class NavigationDrawerRemoteAPI {
  async signOut(uId) {
    return wsQuery('user.signOut', { uId })
  }
}
