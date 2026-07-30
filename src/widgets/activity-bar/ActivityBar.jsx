import { NavLink } from 'react-router-dom'
import './activityBar.css'

const menuItems = [
  { name: 'dashboard', title: 'Главная', to: '/' },
  { name: 'schemes', title: 'Схемы', to: '/schemes' },
  { name: 'equipments', title: 'Оборудование', to: '/equipments' },
  { name: 'analytics', title: 'Аналитика', to: '/archive' },
  // { name: 'settings', title: 'Настройки', to: '/settings' },
  // { name: 'tariff', title: 'Тариф', to: '/tariff' },
  // { name: 'favourites', title: 'Избранное', to: '/favourites' },
]

export default function ActivityBar({ onToggleDrawer }) {
  return (
    <header className="main-header">
      <button type="button" className="left-logo" onClick={onToggleDrawer}>
        <span />
      </button>

      <nav>
        <ul className="menu">
          {menuItems.map((item) => (
            <li key={item.name} className="menu__item" title={item.title}>
              <NavLink
                to={item.to}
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
          title="Theme"
        >
          ◐
        </button>
      </div>
    </header>
  )
}

function toggleTheme() {
  const root = document.documentElement
  const currentTheme =
    root.dataset.theme || localStorage.getItem('theme') || 'light'
  const nextTheme = currentTheme === 'light' ? 'dark' : 'light'

  root.dataset.theme = nextTheme
  localStorage.setItem('theme', nextTheme)
}
