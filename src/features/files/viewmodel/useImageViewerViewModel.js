import { useState } from 'react'
import { getFileUrl } from '../model/service/fileActions'

const MIN_SCALE = 0.05
const MAX_SCALE = 4

export default function useImageViewerViewModel({
  images,
  initialCode,
  onClose,
}) {
  const [state, setState] = useState({
    code: initialCode,
    scale: null,
  })

  const index = Math.max(
    0,
    images.findIndex((file) => file.code === state.code),
  )

  const file = images[index]

  function move(offset) {
    const nextIndex = index + offset

    if (nextIndex < 0 || nextIndex >= images.length) return

    setState({
      code: images[nextIndex].code,
      scale: null,
    })
  }

  function setScale(value) {
    if (!Number.isFinite(value) || value <= 0) return

    setState((current) => ({
      ...current,
      scale: Math.min(MAX_SCALE, Math.max(MIN_SCALE, value)),
    }))
  }

  function fit() {
    setState((current) => ({ ...current, scale: null }))
  }

  return {
    file,
    url: getFileUrl(file),
    index,
    total: images.length,
    scale: state.scale,
    minScale: MIN_SCALE,
    maxScale: MAX_SCALE,
    canPrevious: index > 0,
    canNext: index < images.length - 1,
    previous: () => move(-1),
    next: () => move(1),
    zoomIn: (currentScale) => setScale(currentScale * 1.25),
    zoomOut: (currentScale) => setScale(currentScale / 1.25),
    actualSize: () => setScale(1),
    fit,
    close: () => onClose(file.code),
  }
}
