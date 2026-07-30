import { useEffect } from 'react'

export default function useDatasetViewerResize({
  viewerRef,
  presenter,
  isResizing,
}) {
  useEffect(() => {
    if (!isResizing) {
      return
    }

    function handleMouseMove(event) {
      const viewerRect = viewerRef.current?.getBoundingClientRect()

      if (!viewerRect) {
        return
      }

      presenter.resizeViewer(event.clientX, viewerRect.left, viewerRect.width)
    }

    function handleMouseUp() {
      presenter.stopViewerResizing()
    }

    window.addEventListener('mousemove', handleMouseMove)

    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)

      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [viewerRef, presenter, isResizing])
}
