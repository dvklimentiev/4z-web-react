import { useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function DatasetChartMenu({ menu, onAction, onClose }) {
  const { t } = useTranslation()
  const menuRef = useRef(null)

  const items = [
    {
      action: 'visibility',
      label: menu.isVisible
        ? t('archive.chart.menu.hide')
        : t('archive.chart.menu.show'),
    },
    {
      action: 'shape',
      label: menu.isLinear
        ? t('archive.chart.menu.stepped')
        : t('archive.chart.menu.linear'),
    },
  ]

  useLayoutEffect(() => {
    const element = menuRef.current

    if (!element) return

    const rect = element.getBoundingClientRect()
    const left = Math.max(0, Math.min(menu.x, window.innerWidth - rect.width))
    const top = Math.max(0, Math.min(menu.y, window.innerHeight - rect.height))

    element.style.left = `${left}px`
    element.style.top = `${top}px`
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
          {items.map((item) => (
            <div
              className="__list-item"
              key={item.action}
              onClick={() => onAction(item.action, menu.index)}
            >
              <div className="__list-item--feed">
                <div className="__list-item--cell">{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  )
}
