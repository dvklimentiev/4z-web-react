import { NavLink } from 'react-router-dom'
import { useTranslation } from '../../shared/lib/localization'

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

export default function MainNavigation({ expanded = false }) {
  const { t } = useTranslation()

  return (
    <nav>
      <ul className="menu">
        {menuItems.map((item) => (
          <li key={item.name} className="menu__item" title={t(item.titleKey)}>
            <NavLink
              to={item.to}
              end={item.to === '/'}
              aria-label={t(item.titleKey)}
              className={({ isActive }) =>
                isActive ? 'menu__link menu__link--active' : 'menu__link'
              }
            >
              <span className="icon-block" aria-hidden="true">
                <span className={`icon-block__img icon_${item.name}`} />
              </span>

              <span className="activity-bar__label" aria-hidden={!expanded}>
                {t(item.titleKey)}
              </span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
