import { NavLink } from 'react-router-dom'
import './activityBar.css'
import { useTranslation } from '../../shared/lib/localization'
import { toggleTheme } from '../../shared/lib/theme'

const menuItems = [
  {
    name: 'dashboard',
    titleKey: 'navigation.main.dashboard',
    to: '/',
  },
  {
    name: 'schemes',
    titleKey: 'navigation.main.schemes',
    to: '/schemes',
  },
  {
    name: 'equipments',
    titleKey: 'navigation.main.equipment',
    to: '/equipments',
  },
  {
    name: 'analytics',
    titleKey: 'navigation.main.analytics',
    to: '/archive',
  },
]

export default function ActivityBar({ onToggleDrawer }) {
  const { t } = useTranslation()

  return (
    <header className="main-header">
      <button
        type="button"
        className="left-logo"
        onClick={onToggleDrawer}
        title={t('navigation.actions.openMenu')}
        aria-label={t('navigation.actions.openMenu')}
      >
        <span />
      </button>

      <nav>
        <ul className="menu">
          {menuItems.map((item) => (
            <li key={item.name} className="menu__item" title={t(item.titleKey)}>
              <NavLink
                to={item.to}
                aria-label={t(item.titleKey)}
                className={({ isActive }) =>
                  isActive ? 'menu__link menu__link--active' : 'menu__link'
                }
              >
                <span className="icon-block">
                  <span className={`icon-block__img icon_${item.name}`} />
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="header__footer">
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
