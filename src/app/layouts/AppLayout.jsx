import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import ActivityBar from '../../widgets/activity-bar/ActivityBar'
import NavigationDrawer from '../../widgets/navigation-drawer'
import {
  navigationDrawerManager,
  navigationDrawerRemoteAPI,
} from '../../widgets/navigation-drawer/model'
import { NavigationDrawerPresenter } from '../../widgets/navigation-drawer/model/NavigationDrawerPresenter'
import MobileNotice from '../../shared/ui/mobile-notice/MobileNotice'
import { ProfileModal } from '../../features/profile'
import ApplicationSettingsModal from '../../features/settings/ui/ApplicationSettingsModal'
import FeedbackCreateModal from '../../features/feedback/components/create-modal/ui/FeedbackCreateModal'
import { UpdateNoticeModal } from '../../features/update-notice'
import { APP_RELEASE } from '../../shared/config/appRelease'
import { useApplicationSettings } from '../../features/settings/model/useApplicationSettings'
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
import useAccessDirectories from '../../features/access/viewmodel/useAccessDirectories'
import { NAVIGATION_UI } from '../../shared/config/navigation'
import ModernActivityBar from '../../widgets/activity-bar/ModernActivityBar'

export default function AppLayout() {
  const navigate = useNavigate()
  const directories = useAccessDirectories()
  const menuAnchorRef = useRef(null)
  const applicationSettings = useApplicationSettings()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const navigationMode = ['expanding', 'drawer', 'popover', 'footer'].includes(
    applicationSettings.navigationMode,
  )
    ? applicationSettings.navigationMode
    : 'expanding'

  const isMenuOpen = useSyncExternalStore(
    (listener) => navigationDrawerManager.subscribe(listener),
    () => navigationDrawerManager.isOpen(),
  )

  const isExpanded =
    NAVIGATION_UI === 'legacy' && navigationMode === 'expanding' && isMenuOpen

  useEffect(() => {
    navigationDrawerManager.close()
  }, [navigationMode])
  const [activeModal, setActiveModal] = useState(null)
  const [authData, setAuthData] = useState(() => getAuthData())
  const [startupModal, setStartupModal] = useState(() => {
    const settings = getApplicationSettings()

    if (!settings.togreet) {
      return 'greeting'
    }

    if (settings.dismissedUpdateVersion !== APP_RELEASE.id) {
      return 'updateNotice'
    }

    return null
  })

  async function handleLogout() {
    if (isLoggingOut) return

    setIsLoggingOut(true)
    navigationDrawerManager.close()

    const presenter = new NavigationDrawerPresenter({
      manager: navigationDrawerManager,
      remoteAPI: navigationDrawerRemoteAPI,
      navigate,
    })

    try {
      await presenter.logout()
    } catch (error) {
      console.error('Sign out request failed:', error)
    } finally {
      setIsLoggingOut(false)
    }
  }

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
    Promise.allSettled([directories.reload('users')])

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
    const settings = getApplicationSettings()

    const nextSettings = doNotShowAgain
      ? saveApplicationSettings({
          ...settings,
          togreet: true,
        })
      : settings

    const shouldShowUpdate =
      nextSettings.dismissedUpdateVersion !== APP_RELEASE.id

    setStartupModal(shouldShowUpdate ? 'updateNotice' : null)
  }

  function handleUpdateNoticeClose(doNotShowAgain) {
    if (doNotShowAgain) {
      saveApplicationSettings({
        ...getApplicationSettings(),
        dismissedUpdateVersion: APP_RELEASE.id,
      })
    }

    setStartupModal(null)
  }

  function handleUpdateNoticeDetails(doNotShowAgain) {
    handleUpdateNoticeClose(doNotShowAgain)
    navigate('/about')
  }

  return (
    <div
      className={[
        'app-layout min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]',
        isExpanded ? 'app-layout--expanded' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <MobileNotice />

      {NAVIGATION_UI === 'modern' ? (
        <ModernActivityBar
          user={authData?.user}
          onOpenProfile={() => setActiveModal('profile')}
          onLogout={handleLogout}
          onAction={handleDrawerAction}
          isLoggingOut={isLoggingOut}
        />
      ) : (
        <>
          <ActivityBar
            user={authData?.user}
            onLogout={handleLogout}
            isLoggingOut={isLoggingOut}
            isExpanded={isExpanded}
            isMenuOpen={isMenuOpen}
            navigationMode={navigationMode}
            menuAnchorRef={menuAnchorRef}
            onToggleDrawer={() => navigationDrawerManager.toggle()}
            onOpenProfile={() => {
              navigationDrawerManager.close()
              setActiveModal('profile')
            }}
          >
            {isExpanded && (
              <NavigationDrawer
                variant="embedded"
                onAction={handleDrawerAction}
              />
            )}
          </ActivityBar>

          {navigationMode !== 'expanding' && (
            <NavigationDrawer
              variant={navigationMode}
              anchorRef={menuAnchorRef}
              onAction={handleDrawerAction}
            />
          )}
        </>
      )}

      <main className="app-layout__content min-h-screen">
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
        <FeedbackCreateModal
          user={authData?.user}
          unitId={
            authData?.unit?.id ?? authData?.unit ?? authData?.user?.unit ?? 1
          }
          onClose={() => setActiveModal(null)}
        />
      )}
      {startupModal === 'greeting' && (
        <GreetingModal onClose={handleGreetingClose} />
      )}

      {startupModal === 'updateNotice' && (
        <UpdateNoticeModal
          version={APP_RELEASE.version}
          changes={APP_RELEASE.changes}
          onClose={handleUpdateNoticeClose}
          onDetails={handleUpdateNoticeDetails}
        />
      )}
    </div>
  )
}
