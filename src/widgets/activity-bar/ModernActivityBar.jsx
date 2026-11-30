import { useCallback, useRef, useState, useSyncExternalStore } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from '../../shared/lib/localization'
import { subscribeSystemState } from '../../shared/lib/systemState'
import { getTheme, setTheme } from '../../shared/lib/theme'
import { useApplicationSettings } from '../../features/settings/model/useApplicationSettings'
import { saveApplicationSettings } from '../../features/settings/model/settingsStorage'
import MainNavigation from './MainNavigation'
import ActivityBarPopover from './ActivityBarPopover'
import './activityBar.css'
import './modernActivityBar.css'

const settingsItems = [
  {
    labelKey: 'navigation.main.files',
    path: '/files',
  },
  {
    labelKey: 'navigation.drawer.applicationSettings',
    action: 'application',
  },
  {
    labelKey: 'navigation.drawer.feedback',
    action: 'feedback',
  },
  {
    labelKey: 'navigation.drawer.about',
    path: '/about',
  },
]

export default function ModernActivityBar({
  user,
  onOpenProfile,
  onLogout,
  onAction,
  isLoggingOut = false,
}) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const settings = useApplicationSettings()
  const theme = useSyncExternalStore(subscribeSystemState, getTheme, getTheme)

  const [activeMenu, setActiveMenu] = useState(null)
  const profileRef = useRef(null)
  const settingsRef = useRef(null)

  const closeMenu = useCallback(() => {
    setActiveMenu(null)
  }, [])

  const userName =
    user?.name?.trim() || user?.login || t('navigation.drawer.defaultUserName')

  const userInitial = userName.charAt(0).toUpperCase()

  function toggleMenu(name) {
    setActiveMenu((current) => (current === name ? null : name))
  }

  function handleSettingsItem(item) {
    closeMenu()

    if (item.path) {
      navigate(item.path)
    } else {
      onAction(item.action)
    }
  }

  return (
    <header className="main-header modern-activity-bar">
      <div
        className="modern-activity-bar__logo"
        role="img"
        aria-label={t('product.name')}
      >
        <span aria-hidden="true" />
      </div>

      <div className="activity-bar__body">
        <MainNavigation />
      </div>

      <div className="modern-activity-bar__footer">
        <div className="modern-activity-bar__footer-item">
          <button
            ref={profileRef}
            type="button"
            className="modern-activity-bar__button"
            onClick={() => toggleMenu('profile')}
            disabled={isLoggingOut}
            title={userName}
            aria-label={`${userName} — ${t('navigation.drawer.profile')}`}
            aria-haspopup="dialog"
            aria-expanded={activeMenu === 'profile'}
          >
            <span className="modern-activity-bar__avatar">
              {user?.avatar ? <img src={user.avatar} alt="" /> : userInitial}
            </span>
          </button>
        </div>

        <div className="modern-activity-bar__footer-item">
          <button
            ref={settingsRef}
            type="button"
            className="modern-activity-bar__button modern-activity-bar__settings"
            onClick={() => toggleMenu('settings')}
            disabled={isLoggingOut}
            title={t('settings.applicationTitle')}
            aria-label={t('settings.applicationTitle')}
            aria-haspopup="dialog"
            aria-expanded={activeMenu === 'settings'}
          >
            <span
              className="modern-activity-bar__settings-icon"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {activeMenu && (
        <ActivityBarPopover
          key={activeMenu}
          anchorRef={activeMenu === 'profile' ? profileRef : settingsRef}
          label={t(
            activeMenu === 'profile'
              ? 'navigation.drawer.profile'
              : 'settings.applicationTitle',
          )}
          onClose={closeMenu}
        >
          {activeMenu === 'profile' ? (
            <>
              <button
                type="button"
                className="activity-bar-popover__action"
                onClick={() => {
                  closeMenu()
                  onOpenProfile()
                }}
              >
                {t('navigation.modern.editProfile')}
              </button>

              <button
                type="button"
                className="activity-bar-popover__action"
                disabled={isLoggingOut}
                onClick={() => {
                  closeMenu()
                  onLogout()
                }}
              >
                {t('navigation.modern.switchAccount')}
              </button>
            </>
          ) : (
            <>
              <label className="modern-activity-bar__field">
                <span>{t('navigation.modern.theme')}</span>

                <select
                  value={theme}
                  onChange={(event) => setTheme(event.target.value)}
                >
                  <option value="light">{t('navigation.modern.light')}</option>
                  <option value="dark">{t('navigation.modern.dark')}</option>
                </select>
              </label>

              <label className="modern-activity-bar__field">
                <span>{t('language.label')}</span>

                <select
                  value={settings.language}
                  onChange={(event) =>
                    saveApplicationSettings({
                      language: event.target.value,
                    })
                  }
                >
                  <option value="auto">{t('language.auto')}</option>
                  <option value="ru">{t('language.ru')}</option>
                  <option value="en">{t('language.en')}</option>
                </select>
              </label>

              <hr className="modern-activity-bar__divider" />

              {settingsItems.map((item) => (
                <button
                  key={item.labelKey}
                  type="button"
                  className="activity-bar-popover__action"
                  onClick={() => handleSettingsItem(item)}
                >
                  {t(item.labelKey)}
                </button>
              ))}
            </>
          )}
        </ActivityBarPopover>
      )}
    </header>
  )
}
