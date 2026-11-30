import { NavLink } from 'react-router-dom'
import './activityBar.css'
import { useTranslation } from '../../shared/lib/localization'
import { toggleTheme } from '../../shared/lib/theme'
import MainNavigation from './MainNavigation'

export default function ActivityBar({
  onToggleDrawer,
  onOpenProfile,
  user,
  isExpanded = false,
  isMenuOpen = false,
  children,
  navigationMode = 'expanding',
  menuAnchorRef,
  onLogout,
  isLoggingOut = false,
}) {
  const { t } = useTranslation()

  const userName =
    user?.name?.trim() || user?.login || t('navigation.drawer.defaultUserName')

  const userInitial = userName.charAt(0).toUpperCase()

  return (
    <header
      className={
        isExpanded ? 'main-header main-header--expanded' : 'main-header'
      }
    >
      <button
        type="button"
        className="left-logo"
        onClick={onToggleDrawer}
        title={t(
          isMenuOpen
            ? 'navigation.actions.closeMenu'
            : 'navigation.actions.openMenu',
        )}
        aria-label={t(
          isMenuOpen
            ? 'navigation.actions.closeMenu'
            : 'navigation.actions.openMenu',
        )}
        aria-expanded={isMenuOpen}
        aria-controls={isMenuOpen ? 'application-navigation-menu' : undefined}
      >
        <span className="left-logo__image" aria-hidden="true" />

        {isExpanded && (
          <span className="left-logo__label">{t('product.name')}</span>
        )}
      </button>

      <div className="activity-bar__body">
        <MainNavigation expanded={isExpanded} />
        {children}
      </div>
      <div className="header__footer">
        <button
          type="button"
          className="activity-bar__profile"
          onClick={onOpenProfile}
          title={`${userName} — ${t('navigation.drawer.profile')}`}
          aria-label={t('navigation.drawer.profile')}
        >
          {user?.avatar ? (
            <img src={user.avatar} alt="" />
          ) : (
            <span>{userInitial}</span>
          )}
        </button>
        {navigationMode === 'footer' && (
          <button
            ref={menuAnchorRef}
            type="button"
            className="activity-bar__menu-toggle"
            onClick={onToggleDrawer}
            title={t(
              isMenuOpen
                ? 'navigation.actions.closeMenu'
                : 'navigation.actions.openMenu',
            )}
            aria-label={t(
              isMenuOpen
                ? 'navigation.actions.closeMenu'
                : 'navigation.actions.openMenu',
            )}
            aria-expanded={isMenuOpen}
            aria-controls={
              isMenuOpen ? 'application-navigation-menu' : undefined
            }
          >
            <span className="activity-bar__menu-icon" aria-hidden="true" />
          </button>
        )}
        <button
          type="button"
          className="activity-bar__logout"
          onClick={onLogout}
          disabled={isLoggingOut}
          aria-busy={isLoggingOut}
          title={t('navigation.actions.logout')}
          aria-label={t('navigation.actions.logout')}
        >
          <span className="activity-bar__logout-icon" aria-hidden="true" />
        </button>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          title={t('navigation.actions.toggleTheme')}
          aria-label={t('navigation.actions.toggleTheme')}
        >
          ◐
        </button>
      </div>
    </header>
  )
}
