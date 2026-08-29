import './navigationDrawer.css'
import { useEffect, useMemo, useRef, useSyncExternalStore } from 'react'
import { useNavigate } from 'react-router-dom'
import { navigationDrawerManager, navigationDrawerRemoteAPI } from '../model'
import { NavigationDrawerPresenter } from '../model/NavigationDrawerPresenter'
import { useTranslation } from '../../../shared/lib/localization'

export default function NavigationDrawer({ onAction }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const drawerRef = useRef(null)

  const isOpen = useSyncExternalStore(
    (listener) => navigationDrawerManager.subscribe(listener),
    () => navigationDrawerManager.isOpen(),
  )

  const presenter = useMemo(
    () =>
      new NavigationDrawerPresenter({
        manager: navigationDrawerManager,
        remoteAPI: navigationDrawerRemoteAPI,
        navigate,
        onAction,
      }),
    [navigate, onAction],
  )

  useEffect(() => {
    if (!isOpen) {
      return undefined
    }

    function handleDocumentClick(event) {
      if (drawerRef.current?.contains(event.target)) {
        return
      }

      presenter.close()
    }

    const timerId = window.setTimeout(() => {
      document.addEventListener('click', handleDocumentClick)
    }, 0)

    return () => {
      window.clearTimeout(timerId)
      document.removeEventListener('click', handleDocumentClick)
    }
  }, [isOpen, presenter])

  const drawerItems = presenter.getDrawerItems()

  const { userName, userEmail, userAvatar, userInitial } =
    presenter.getAccountViewModel()

  const displayUserName =
    userName?.trim() || t('navigation.drawer.defaultUserName')

  const displayUserInitial =
    userInitial || displayUserName.charAt(0).toUpperCase()

  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="navigation-drawer__backdrop"
          aria-label={t('navigation.actions.closeMenu')}
          title={t('navigation.actions.closeMenu')}
          onClick={() => presenter.close()}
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
                {userAvatar ? (
                  <img src={userAvatar} alt="" />
                ) : (
                  displayUserInitial
                )}
              </div>

              <div className="navigation-drawer__account-name">
                <a href="#">{displayUserName}</a>
                <a href="#">{userEmail}</a>
              </div>
            </div>
          </div>

          <ul className="navigation-drawer__menu">
            {drawerItems.map((item) => (
              <li key={item.action} className="navigation-drawer__menu-item">
                <button
                  type="button"
                  onClick={() => presenter.handleItemClick(item)}
                >
                  {t(item.labelKey)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  )
}
