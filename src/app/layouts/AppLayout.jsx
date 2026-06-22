import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import ActivityBar from '../../widgets/activity-bar/ActivityBar'
import NavigationDrawer from '../../widgets/navigation-drawer/NavigationDrawer'
import MobileNotice from '../../shared/ui/mobile-notice/MobileNotice'
import ProfileModal from '../../features/profile/ui/ProfileModal'
import ApplicationSettingsModal from '../../features/settings/ui/ApplicationSettingsModal'
import FeedbackModal from '../../features/feedback/ui/FeedbackModal'
import AboutModal from '../../features/about/ui/AboutModal'
import {
  getAuthData,
  getLocalAccounts,
  saveAuthData,
  saveLocalAccount,
} from '../../features/auth/model/authStorage'
import GreetingModal from '../../features/greeting/ui/GreetingModal'
import {
  getApplicationSettings,
  saveApplicationSettings,
} from '../../features/settings/model/settingsStorage'

export default function AppLayout() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [activeModal, setActiveModal] = useState(null)
  const [authData, setAuthData] = useState(() => getAuthData())
  const [isGreetingOpen, setIsGreetingOpen] = useState(() => {
    const settings = getApplicationSettings()

    return !settings.togreet
  })

  function handleDrawerAction(action) {
    setActiveModal(action)
  }

  function handleUserChange(changes) {
    const nextUser = {
      ...authData?.user,
      ...changes,
    }

    const nextAuthData = {
      ...authData,
      user: nextUser,
      raw: authData?.raw
        ? {
            ...authData.raw,
            user: nextUser,
          }
        : authData?.raw,
    }

    saveAuthData(nextAuthData)
    setAuthData(nextAuthData)

    const localAccount = getLocalAccounts().find(
      (account) => account.login === authData?.login,
    )

    if (localAccount) {
      saveLocalAccount({
        ...localAccount,
        name: nextUser.name,
        avatar: nextUser.avatar,
      })
    }
  }

  function handleUnitChange(changes) {
    const nextUnit = {
      ...authData?.unit,
      ...changes,
    }

    const nextAuthData = {
      ...authData,
      unit: nextUnit,
      raw: authData?.raw
        ? {
            ...authData.raw,
            unit: nextUnit,
          }
        : authData?.raw,
    }

    saveAuthData(nextAuthData)
    setAuthData(nextAuthData)
  }

  function handleGreetingClose(doNotShowAgain) {
    if (doNotShowAgain) {
      saveApplicationSettings({
        ...getApplicationSettings(),
        togreet: true,
      })
    }

    setIsGreetingOpen(false)
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <MobileNotice />

      <ActivityBar onToggleDrawer={() => setIsDrawerOpen((value) => !value)} />

      <NavigationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onAction={handleDrawerAction}
      />

      <main className="min-h-screen pl-[65px]">
        <Outlet />
      </main>

      {activeModal === 'profile' && (
        <ProfileModal
          user={authData?.user}
          onClose={() => setActiveModal(null)}
          onUserChange={handleUserChange}
          unit={authData?.unit ?? authData?.user?.unit}
          onUnitChange={handleUnitChange}
        />
      )}

      {activeModal === 'application' && (
        <ApplicationSettingsModal onClose={() => setActiveModal(null)} />
      )}

      {activeModal === 'feedback' && (
        <FeedbackModal
          user={authData?.user}
          unitId={
            authData?.unit?.id ?? authData?.unit ?? authData?.user?.unit ?? 1
          }
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'about' && (
        <AboutModal
          unitId={authData?.unit?.id ?? authData?.unit ?? authData?.user?.unit}
          onClose={() => setActiveModal(null)}
        />
      )}
      {isGreetingOpen && <GreetingModal onClose={handleGreetingClose} />}
    </div>
  )
}
