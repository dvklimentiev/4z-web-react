import { useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import './activityBarPopover.css'

export default function ActivityBarPopover({
  anchorRef,
  label,
  onClose,
  children,
}) {
  const panelRef = useRef(null)

  useLayoutEffect(() => {
    const anchor = anchorRef.current
    const panel = panelRef.current

    if (!anchor || !panel) return undefined

    function updatePosition() {
      const rect = anchor.getBoundingClientRect()
      const width = panel.offsetWidth
      const height = panel.offsetHeight

      const left = Math.max(
        12,
        Math.min(rect.right + 24, window.innerWidth - width - 12),
      )

      const top = Math.max(
        12,
        Math.min(rect.bottom - height, window.innerHeight - height - 12),
      )

      panel.style.left = `${left}px`
      panel.style.top = `${top}px`
    }

    updatePosition()

    const observer = new ResizeObserver(updatePosition)
    observer.observe(panel)
    observer.observe(anchor)

    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', updatePosition, true)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updatePosition)
      window.removeEventListener('scroll', updatePosition, true)
    }
  }, [anchorRef])

  useEffect(() => {
    const anchor = anchorRef.current
    const panel = panelRef.current

    panel
      ?.querySelector('button:not(:disabled), select:not(:disabled), a[href]')
      ?.focus()

    function isInside(target) {
      return panel?.contains(target) || anchor?.contains(target)
    }

    function handlePointerDown(event) {
      if (!isInside(event.target)) onClose()
    }

    function handleFocus(event) {
      if (!isInside(event.target)) onClose()
    }

    function handleKeyDown(event) {
      if (event.key !== 'Escape' || event.defaultPrevented) {
        return
      }

      event.preventDefault()
      onClose()
      anchor?.focus()
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('focusin', handleFocus)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('focusin', handleFocus)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [anchorRef, onClose])

  return createPortal(
    <div
      ref={panelRef}
      className="activity-bar-popover"
      role="dialog"
      aria-label={label}
    >
      {children}
    </div>,
    document.body,
  )
}
