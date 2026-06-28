import './navigationDrawer.css'
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  clearAuthData,
  getAuthData,
  markLocalAccountLoggedOut,
} from '../../features/auth/model/authStorage'

import { wsQuery } from '../../shared/api/wsClient'

const drawerItems = [
  { label: 'Профиль пользователя', action: 'profile' },
  // { label: 'Линии данных', action: 'dataline' },
  { label: 'Настройки приложения', action: 'application' },
  // { label: 'Обратная связь', action: 'feedback' },
  { label: 'О приложении', action: 'about' },
  { label: 'Выйти', action: 'logout' },
]

export default function NavigationDrawer({ isOpen, onClose, onAction }) {
  const navigate = useNavigate()

  const drawerRef = useRef(null)

  useEffect(() => {
    if (!isOpen) {
      return undefined
    }

    function handleDocumentClick(event) {
      if (drawerRef.current?.contains(event.target)) {
        return
      }

      onClose()
    }

    const timerId = window.setTimeout(() => {
      document.addEventListener('click', handleDocumentClick)
    }, 0)

    return () => {
      window.clearTimeout(timerId)
      document.removeEventListener('click', handleDocumentClick)
    }
  }, [isOpen, onClose])

  const authData = getAuthData()

  const userName =
    authData?.user?.name ||
    authData?.user?.login ||
    authData?.login ||
    'Пользователь'

  const userEmail =
    authData?.user?.email || authData?.user?.mail || authData?.login || ''

  const userAvatar = authData?.user?.avatar
  const userInitial = userName.trim().charAt(0).toUpperCase() || 'U'

  async function handleItemClick(item) {
    if (item.action === 'logout') {
      const authData = getAuthData()
      const uId = authData?.user?.uId

      try {
        if (uId) {
          await wsQuery('user.signOut', { uId })
        }
      } finally {
        if (authData?.login) {
          markLocalAccountLoggedOut(authData.login)
        }

        clearAuthData()
        onClose()
        navigate('/auth', { replace: true })
      }

      return
    }
    onAction?.(item.action)
    onClose()
  }

  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="navigation-drawer__backdrop"
          aria-label="Закрыть меню"
          onClick={onClose}
        />
      )}

      <aside
        ref={drawerRef}
        className={
          isOpen
            ? 'navigation-drawer navigation-drawer--visible'
            : 'navigation-drawer'
        }
      >
        <div className="navigation-drawer__container">
          <div className="navigation-drawer__account">
            <div className="navigation-drawer__account-body">
              <div className="navigation-drawer__avatar">
                {userAvatar ? <img src={userAvatar} alt="" /> : userInitial}
              </div>

              <div className="navigation-drawer__account-name">
                <a href="#">{userName}</a>
                <a href="#">{userEmail}</a>
              </div>
            </div>
          </div>

          <ul className="navigation-drawer__menu">
            {drawerItems.map((item) => (
              <li key={item.action} className="navigation-drawer__menu-item">
                <button type="button" onClick={() => handleItemClick(item)}>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  )
}
