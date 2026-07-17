import {
  clearAuthData,
  getAuthData,
  markLocalAccountLoggedOut,
} from '../../../features/auth/model/authStorage'
import NavigationDrawerManager from './manager'
import NavigationDrawerRemoteAPI from './remoteAPI'

export const navigationDrawerManager = new NavigationDrawerManager({
  getAuthData,
  clearAuthData,
  markLocalAccountLoggedOut,
})

export const navigationDrawerRemoteAPI = new NavigationDrawerRemoteAPI()
