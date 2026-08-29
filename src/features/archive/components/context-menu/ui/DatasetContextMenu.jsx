import { useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from '../../../../../shared/lib/localization'

const MENU_ITEMS = [
  {
    action: 'create',
    labelKey: 'archive.contextMenu.create',
  },
  {
    action: 'edit',
    labelKey: 'archive.contextMenu.edit',
  },
  {
    separator: true,
  },
  {
    action: 'remove',
    labelKey: 'archive.contextMenu.remove',
  },
]

export default function DatasetContextMenu({ menu, onAction, onClose }) {
  const { t } = useTranslation()
  const menuRef = useRef(null)

  const visibleItems =
    menu.item?.id == null
      ? MENU_ITEMS.filter((item) => item.action === 'create')
      : MENU_ITEMS

  useLayoutEffect(() => {
    const element = menuRef.current

    if (!element) {
      return
    }

    const rect = element.getBoundingClientRect()

    element.style.left = `${Math.min(menu.x, window.innerWidth - rect.width)}px`

    element.style.top = `${Math.min(
      menu.y,
      window.innerHeight - rect.height,
    )}px`
  }, [menu])

  useEffect(() => {
    function handleOutsideClick(event) {
      if (!menuRef.current?.contains(event.target)) {
        onClose()
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('click', handleOutsideClick)
    document.addEventListener('contextmenu', handleOutsideClick)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('click', handleOutsideClick)
      document.removeEventListener('contextmenu', handleOutsideClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return createPortal(
    <div ref={menuRef} className="gfw__popup-menu __enabled" role="menu">
      <div className="__menu--feed">
        <div className="__menu--list">
          {visibleItems.map((item, index) =>
            item.separator ? (
              <div
                className="__list-item--selector"
                key={`separator-${index}`}
                role="separator"
              >
                <div className="__list-item--hr" />
              </div>
            ) : (
              <button
                type="button"
                className="__list-item"
                key={item.action}
                role="menuitem"
                onClick={() => onAction(item.action, menu.item)}
              >
                <span className="__list-item--feed">
                  <span className="__list-item--cell">{t(item.labelKey)}</span>
                </span>
              </button>
            ),
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
