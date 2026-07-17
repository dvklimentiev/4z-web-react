import { useEffect } from 'react'

export default function useSchemeDetailResize({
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

      presenter.resizeInfo({
        pointerX: event.clientX,
        detailRight: detailRect.right,
        detailWidth: detailRect.width,
      })
    }

    function handleMouseUp() {
      presenter.stopResizing()
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [detailRef, presenter, isResizing])
}
