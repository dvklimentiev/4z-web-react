import { useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from '../../../../../shared/lib/localization'

function createItems({ isWidgetAvailable, isInWidget, permissions }) {
  const editingItems = [
    ...(permissions.canCreate
      ? [
          {
            action: 'create',
            labelKey: 'schemes.contextMenu.create',
          },
        ]
      : []),

    ...(permissions.canUpdate
      ? [
          {
            action: 'edit',
            labelKey: 'schemes.contextMenu.edit',
          },
          {
            action: 'rename',
            labelKey: 'schemes.contextMenu.rename',
          },
        ]
      : []),
  ]

  return [
    ...editingItems,

    ...(editingItems.length ? [{ separator: true }] : []),

    {
      action: 'toggle-widget',
      labelKey: isInWidget
        ? 'schemes.contextMenu.removeFromWidget'
        : 'schemes.contextMenu.addToWidget',
      disabled: !isWidgetAvailable,
    },

    ...(permissions.canRemove
      ? [
          { separator: true },
          {
            action: 'remove',
            labelKey: 'schemes.contextMenu.remove',
          },
        ]
      : []),
  ]
}

export default function SchemeContextMenu({
  menu,
  permissions = {},
  isWidgetAvailable,
  isInWidget,
  onAction,
  onClose,
}) {
  const { t } = useTranslation()
  const menuRef = useRef(null)

  const items = createItems({
    permissions,
    isWidgetAvailable,
    isInWidget,
  })

  const visibleItems = menu.item
    ? items
    : items.filter((item) => item.action === 'create')

  useLayoutEffect(() => {
    const element = menuRef.current

    if (!element) {
      return
    }

    const rect = element.getBoundingClientRect()

    element.style.left = `${Math.min(menu.x, window.innerWidth - rect.width)}px`
    element.style.top = `${Math.min(menu.y, window.innerHeight - rect.height)}px`
  }, [menu, visibleItems.length])

  useEffect(() => {
    function handleClose(event) {
      if (!menuRef.current?.contains(event.target)) {
        onClose()
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const timerId = window.setTimeout(() => {
      document.addEventListener('click', handleClose)
      document.addEventListener('contextmenu', handleClose)
      document.addEventListener('keydown', handleKeyDown)
    }, 0)

    return () => {
      window.clearTimeout(timerId)
      document.removeEventListener('click', handleClose)
      document.removeEventListener('contextmenu', handleClose)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  if (visibleItems.length === 0) return null

  return createPortal(
    <div ref={menuRef} className="gfw__popup-menu __enabled">
      <div className="__menu--feed">
        <div className="__menu--list">
          {visibleItems.map((item, index) =>
            item.separator ? (
              <div className="__list-item--selector" key={index}>
                <div className="__list-item--hr" />
              </div>
            ) : (
              <button
                type="button"
                className="__list-item"
                key={item.action}
                disabled={item.disabled}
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
