import { useEffect } from 'react'

export default function useSchemesSidebarResize({
  pageRef,
  presenter,
  isResizing,
}) {
  useEffect(() => {
    if (!isResizing) {
      return
    }

    function handleMouseMove(event) {
      const pageRect = pageRef.current?.getBoundingClientRect()

      if (!pageRect) {
        return
      }

      presenter.resizeSidebar(event.clientX, pageRect.left, pageRect.width)
    }

    function handleMouseUp() {
      presenter.stopSidebarResizing()
    }

    window.addEventListener('mousemove', handleMouseMove)

    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)

      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isResizing, pageRef, presenter])
}
