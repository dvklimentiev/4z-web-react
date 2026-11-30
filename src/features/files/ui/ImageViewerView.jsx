import { useEffect, useId, useRef, useState } from 'react'
import { useTranslation } from '../../../shared/lib/localization'
import { isEditableTarget } from '../../../shared/lib/hotkeys'

export default function ImageViewerView({ viewModel }) {
  const { t, intlLocale } = useTranslation()
  const id = useId()
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const stageRef = useRef(null)
  const imageRef = useRef(null)

  const [viewport, setViewport] = useState({ width: 0, height: 0 })
  const [image, setImage] = useState(null)

  const {
    file,
    url,
    index,
    total,
    scale,
    minScale,
    maxScale,
    canPrevious,
    canNext,
    previous,
    next,
    zoomIn,
    zoomOut,
    actualSize,
    fit,
    close,
  } = viewModel

  const loaded = Boolean(image?.url === url && image.status === 'loaded')

  const failed = !url || (image?.url === url && image.status === 'error')

  const fitScale =
    loaded && viewport.width > 0 && viewport.height > 0
      ? Math.min(
          Math.max(1, viewport.width - 2) / image.width,
          Math.max(1, viewport.height - 2) / image.height,
          1,
        )
      : 1

  const currentScale = scale ?? fitScale

  const scaleText = new Intl.NumberFormat(intlLocale, {
    style: 'percent',
    maximumFractionDigits: 0,
  }).format(currentScale)

  useEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow

    dialog.showModal()
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect
      setViewport({ width, height })
    })

    observer.observe(stageRef.current)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const stage = stageRef.current

    if (!stage || !loaded) return

    stage.scrollLeft = Math.max(0, (stage.scrollWidth - stage.clientWidth) / 2)

    stage.scrollTop = Math.max(0, (stage.scrollHeight - stage.clientHeight) / 2)
  }, [file.code, currentScale, loaded])

  function handleKeyDown(event) {
    if (
      event.defaultPrevented ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      isEditableTarget(event.target)
    ) {
      return
    }

    switch (event.key) {
      case 'ArrowLeft':
        previous()
        break
      case 'ArrowRight':
        next()
        break
      case '+':
      case '=':
        if (loaded) zoomIn(currentScale)
        break
      case '-':
      case '_':
        if (loaded) zoomOut(currentScale)
        break
      case '0':
        fit()
        break
      case '1':
        if (loaded) actualSize()
        break
      default:
        return
    }

    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <dialog
      ref={dialogRef}
      className="image-viewer"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-help`}
      onKeyDown={handleKeyDown}
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
    >
      <header className="image-viewer__header">
        <h2 id={`${id}-title`} title={file.name}>
          {file.name}
        </h2>

        <div className="image-viewer__controls">
          <button
            type="button"
            className="files-button"
            onClick={previous}
            disabled={!canPrevious}
            aria-label={t('files.viewer.previous')}
          >
            ←
          </button>

          <button
            type="button"
            className="files-button"
            onClick={next}
            disabled={!canNext}
            aria-label={t('files.viewer.next')}
          >
            →
          </button>

          <button
            type="button"
            className="files-button"
            onClick={() => zoomOut(currentScale)}
            disabled={!loaded || currentScale <= minScale}
            aria-label={t('files.viewer.zoomOut')}
          >
            −
          </button>

          <output aria-label={t('files.viewer.scale')}>
            {loaded ? scaleText : '—'}
          </output>

          <button
            type="button"
            className="files-button"
            onClick={() => zoomIn(currentScale)}
            disabled={!loaded || currentScale >= maxScale}
            aria-label={t('files.viewer.zoomIn')}
          >
            +
          </button>

          <button
            type="button"
            className="files-button"
            onClick={fit}
            aria-pressed={scale === null}
          >
            {t('files.viewer.fit')}
          </button>

          <button
            type="button"
            className="files-button"
            onClick={actualSize}
            disabled={!loaded}
            aria-label={t('files.viewer.actualSize')}
          >
            1:1
          </button>

          <button
            ref={closeRef}
            type="button"
            className="files-button"
            onClick={close}
            aria-label={t('common.actions.close')}
          >
            ×
          </button>
        </div>
      </header>

      <div
        ref={stageRef}
        className="image-viewer__stage"
        tabIndex={0}
        aria-label={t('files.viewer.imageArea')}
      >
        <div className="image-viewer__canvas">
          {url && !failed && (
            <img
              key={url}
              ref={imageRef}
              src={url}
              alt={file.name}
              draggable={false}
              style={{
                width: loaded ? image.width * currentScale : 0,
                height: loaded ? image.height * currentScale : 0,
              }}
              onLoad={(event) => {
                if (event.currentTarget !== imageRef.current) return

                const element = event.currentTarget

                setImage({
                  url,
                  status:
                    element.naturalWidth && element.naturalHeight
                      ? 'loaded'
                      : 'error',
                  width: element.naturalWidth,
                  height: element.naturalHeight,
                })
              }}
              onError={(event) => {
                if (event.currentTarget === imageRef.current) {
                  setImage({ url, status: 'error' })
                }
              }}
            />
          )}

          {!loaded && !failed && (
            <p role="status">{t('common.status.loading')}</p>
          )}

          {failed && <p role="alert">{t('files.viewer.loadError')}</p>}
        </div>
      </div>

      <footer className="image-viewer__footer">
        <span role="status">
          {t('files.viewer.counter', {
            index: index + 1,
            total,
          })}
        </span>

        <span id={`${id}-help`}>{t('files.viewer.help')}</span>
      </footer>
    </dialog>
  )
}
