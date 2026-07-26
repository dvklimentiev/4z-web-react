import { useEffect } from 'react'

export default function useDatasetInfoResize({
  detailRef,
  presenter,
  isResizing,
}) {
  useEffect(() => {
    if (!isResizing) {
      return
    }

    function handleMouseMove(event) {
      const detailRect = detailRef.current?.getBoundingClientRect()

      if (!detailRect) {
        return
      }

      presenter.resizeInfo(event.clientX, detailRect.right, detailRect.width)
    }

    function handleMouseUp() {
      presenter.stopInfoResizing()
    }

    window.addEventListener('mousemove', handleMouseMove)

    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)

      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [detailRef, presenter, isResizing])
}
