import ProfileManager from './model/manager'
import ProfileRemoteAPI from './model/remoteAPI'

export { default as UserProfile } from './model/data/UserProfile'
export { default as CompanyProfile } from './model/data/CompanyProfile'

export { default as ProfileModal } from './components/profile-modal/ui/ProfileModal'
export { default as ProfileResultModal } from './components/result-modal/ui/ProfileResultModal'

export { ProfileManager, ProfileRemoteAPI }

export function createProfileManager(connector) {
  return new ProfileManager(new ProfileRemoteAPI(connector))
}
