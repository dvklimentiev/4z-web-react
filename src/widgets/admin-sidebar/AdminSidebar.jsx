import { NavLink, useNavigate } from 'react-router-dom'
import {
  clearAdminAuthData,
  getAdminAuthData,
  markLocalAdminAccountLoggedOut,
} from '../../features/auth/model/authStorage'
import { wsQuery } from '../../shared/api/wsClient'
import './adminSidebar.css'
import { useTranslation } from '../../shared/lib/localization'
import { toggleTheme } from '../../shared/lib/theme'

function getRoles(user) {
  if (Array.isArray(user?.roles)) {
    return user.roles
  }

  return String(user?.roles || '')
    .split(',')
    .map((role) => role.trim())
    .filter(Boolean)
}

function isSuperAdmin(user) {
  return getRoles(user).includes('super')
}

const menuItems = [
  {
    labelKey: 'navigation.admin.profile',
    to: '/admin/profiles',
  },
  {
    labelKey: 'navigation.admin.sensors',
    to: '/admin/sensors',
  },
  {
    labelKey: 'navigation.admin.equipment',
    to: '/admin/equipment',
  },
  {
    labelKey: 'navigation.admin.users',
    to: '/admin/users',
  },
  {
    labelKey: 'accessRoles.title',
    to: '/admin/roles',
  },
  {
    labelKey: 'navigation.admin.organizations',
    to: '/admin/organizations',
    superOnly: true,
  },
  {
    labelKey: 'navigation.admin.securityLog',
    to: '/admin/security-log',
  },
  {
    labelKey: 'navigation.admin.settings',
    to: '/admin/settings',
  },
]

export default function AdminSidebar({ authData: authDataProp }) {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const authData = authDataProp ?? getAdminAuthData()
  const adminName =
    authData?.user?.name ||
    authData?.login ||
    t('navigation.admin.defaultUserName')
  const adminEmail =
    authData?.user?.email || authData?.user?.login || authData?.login || ''
  const adminAvatar = authData?.user?.avatar
  const adminInitial = adminName.trim().charAt(0).toUpperCase() || 'A'

  async function handleLogout() {
    const authData = getAdminAuthData()
    const uId = authData?.user?.uId

    try {
      if (uId) {
        await wsQuery('user.signOut', { uId })
      }
    } finally {
      if (authData?.login) {
        markLocalAdminAccountLoggedOut(authData.login)
      }

      clearAdminAuthData()
      navigate('/auth', { replace: true })
    }
  }

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar__brand">4Z Admin</div>

      <div className="admin-sidebar__account">
        <div className="admin-sidebar__avatar">
          {adminAvatar ? (
            <img src={adminAvatar} alt="" />
          ) : (
            <span>{adminInitial}</span>
          )}
        </div>

        <div className="admin-sidebar__account-info">
          <div className="admin-sidebar__account-name">{adminName}</div>
          <div className="admin-sidebar__account-email">{adminEmail}</div>
        </div>
      </div>

      <nav className="admin-sidebar__nav">
        {menuItems
          .filter((item) => !item.superOnly || isSuperAdmin(authData?.user))
          .map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive
                  ? 'admin-sidebar__link admin-sidebar__link--active'
                  : 'admin-sidebar__link'
              }
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
      </nav>

      <div className="admin-sidebar__footer">
        <button
          type="button"
          className="admin-sidebar__theme"
          onClick={toggleTheme}
          title={t('navigation.actions.toggleTheme')}
          aria-label={t('navigation.actions.toggleTheme')}
        >
          ◐
        </button>

        <button
          type="button"
          className="admin-sidebar__logout"
          onClick={handleLogout}
        >
          {t('navigation.actions.logout')}
        </button>
      </div>
    </aside>
  )
}
