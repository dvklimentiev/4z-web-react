import { useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

const items = [
  { action: 'create', label: 'Новый dataset' },
  { action: 'edit', label: 'Редактировать' },
  { separator: true },
  { action: 'remove', label: 'Удалить' },
]

export default function DatasetContextMenu({ menu, onAction, onClose }) {
  const menuRef = useRef(null)

  const visibleItems =
    menu.item?.id == null
      ? items.filter((item) => item.action === 'create')
      : items

  useLayoutEffect(() => {
    const element = menuRef.current

    if (!element) return

    const rect = element.getBoundingClientRect()

    element.style.left = `${Math.min(menu.x, window.innerWidth - rect.width)}px`
    element.style.top = `${Math.min(menu.y, window.innerHeight - rect.height)}px`
  }, [menu])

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

    document.addEventListener('click', handleClose)
    document.addEventListener('contextmenu', handleClose)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('click', handleClose)
      document.removeEventListener('contextmenu', handleClose)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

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
              <div
                className="__list-item"
                key={item.action}
                onClick={() => onAction(item.action, menu.item)}
              >
                <div className="__list-item--feed">
                  <div className="__list-item--cell">{item.label}</div>
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
