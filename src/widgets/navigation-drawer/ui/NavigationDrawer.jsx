import './navigationDrawer.css'
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from 'react'
import { useNavigate } from 'react-router-dom'
import { navigationDrawerManager, navigationDrawerRemoteAPI } from '../model'
import { NavigationDrawerPresenter } from '../model/NavigationDrawerPresenter'
import { useTranslation } from '../../../shared/lib/localization'

export default function NavigationDrawer({
  onAction,
  variant = 'drawer',
  anchorRef,
}) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const drawerRef = useRef(null)
  const isEmbedded = variant === 'embedded'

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

  useLayoutEffect(() => {
    if (variant !== 'footer' || !isOpen) return undefined

    function updatePosition() {
      const anchor = anchorRef?.current
      const menu = drawerRef.current

      if (!anchor || !menu) return

      const rect = anchor.getBoundingClientRect()

      menu.style.setProperty(
        '--footer-menu-bottom',
        `${Math.max(12, window.innerHeight - rect.bottom)}px`,
      )

      menu.style.setProperty(
        '--footer-menu-max-height',
        `${Math.max(0, rect.bottom - 12)}px`,
      )
    }

    updatePosition()
    window.addEventListener('resize', updatePosition)

    return () => {
      window.removeEventListener('resize', updatePosition)
    }
  }, [variant, isOpen, anchorRef])

  useEffect(() => {
    if (!isOpen) return undefined

    const openingButton = document.activeElement

    function handleDocumentClick(event) {
      if (isEmbedded || drawerRef.current?.contains(event.target)) {
        return
      }

      presenter.close()
    }

    function handleKeyDown(event) {
      if (event.key !== 'Escape' || event.defaultPrevented) return

      event.preventDefault()
      presenter.close()
      if (openingButton instanceof HTMLElement && openingButton.isConnected) {
        openingButton.focus()
      }
    }

    const timerId = window.setTimeout(() => {
      document.addEventListener('click', handleDocumentClick)
    }, 0)

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(timerId)
      document.removeEventListener('click', handleDocumentClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, isEmbedded, presenter])

  const drawerItems = presenter.getDrawerItems()

  function handleItemClick(item) {
    if (isEmbedded && item.path) {
      navigate(item.path)
      return
    }

    presenter.handleItemClick(item)
  }

  const className = [
    'navigation-drawer',
    `navigation-drawer--${variant}`,
    isOpen ? 'navigation-drawer--visible' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      {isOpen && !isEmbedded && (
        <button
          type="button"
          className="navigation-drawer__backdrop"
          aria-label={t('navigation.actions.closeMenu')}
          onClick={() => presenter.close()}
        />
      )}

      <aside
        id="application-navigation-menu"
        ref={drawerRef}
        className={className}
        inert={!isOpen}
        aria-label={t('navigation.actions.openMenu')}
      >
        <div className="navigation-drawer__container">
          <ul className="navigation-drawer__menu">
            {drawerItems.map((item) => (
              <li key={item.action} className="navigation-drawer__menu-item">
                <button type="button" onClick={() => handleItemClick(item)}>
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
