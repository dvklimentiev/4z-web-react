import { NavLink } from 'react-router-dom'

const menuItems = [
  { label: 'Главная', to: '/dashboard' },
  { label: 'Схемы', to: '/schemes' },
  { label: 'Архив', to: '/archive' },
  { label: 'Пользователи', to: '/users' },
  { label: 'Настройки', to: '/settings' },
]

export default function Sidebar() {
  return (
    <aside className="border-r border-[var(--color-border)] bg-[var(--color-surface)] p-4">
      <div className="mb-6 text-lg font-semibold text-[var(--color-text)]">
        4Z
      </div>

      <nav className="space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              [
                'block rounded px-3 py-2 text-sm transition',
                isActive
                  ? 'bg-[var(--color-primary)] text-white'
                  : 'text-[var(--color-text-muted)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text)]',
              ].join(' ')
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
