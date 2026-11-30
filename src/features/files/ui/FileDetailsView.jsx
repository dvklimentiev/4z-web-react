import { useEffect, useId, useRef, useState } from 'react'
import { useTranslation } from '../../../shared/lib/localization'
import { httpUrl, formatFileSize, formatFileDate } from './filePresentation'

export default function FileDetailsView({ viewModel }) {
  const { t, intlLocale } = useTranslation()
  const id = useId()
  const panelRef = useRef(null)
  const returnFocusRef = useRef(null)
  const [failedUrls, setFailedUrls] = useState([])

  const {
    file,
    url,
    copyStatus,
    downloadStatus,
    copyLink,
    download,
    close,
    openViewer,
    canRemove,
    requestRemove,
  } = viewModel

  const isImage = file.category === 'image'
  const previewUrl = [httpUrl(file.urlPreview), url].find(
    (source) => source && !failedUrls.includes(source),
  )

  useEffect(() => {
    const panel = panelRef.current

    if (panel && document.activeElement !== panel) {
      returnFocusRef.current = document.activeElement
      panel.focus()
    }
  }, [])

  async function closePanel() {
    const panel = panelRef.current
    if (!panel || panel.inert) return

    const opener = returnFocusRef.current
    if (opener instanceof HTMLElement && opener.isConnected) {
      opener.focus({ preventScroll: true })
    }

    panel.inert = true

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (!reduceMotion && typeof panel.animate === 'function') {
      const animation = panel.animate(
        [
          { transform: getComputedStyle(panel).transform },
          { transform: 'translateX(100%)' },
        ],
        { duration: 180, easing: 'ease-in', fill: 'forwards' },
      )

      try {
        await animation.finished
      } catch {
        // Анимация может прерваться при смене файла или уходе со страницы.
      }
    }

    if (panel.isConnected) close()
  }

  return (
    <aside
      ref={panelRef}
      className="file-details"
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          event.stopPropagation()
          closePanel()
        }
      }}
    >
      <div className="file-details__header">
        <h2 id={`${id}-title`}>{t('files.details.title')}</h2>

        <button
          type="button"
          className="files-button"
          onClick={closePanel}
          aria-label={t('common.actions.close')}
        >
          ×
        </button>
      </div>

      <h3>{file.name}</h3>

      <button
        type="button"
        className="file-details__preview"
        onClick={openViewer}
        disabled={!isImage || !url}
        aria-label={t('files.viewer.open')}
      >
        {isImage && previewUrl ? (
          <img
            key={previewUrl}
            src={previewUrl}
            alt={file.name}
            onError={() => {
              setFailedUrls((current) =>
                current.includes(previewUrl)
                  ? current
                  : [...current, previewUrl],
              )
            }}
          />
        ) : (
          <span>
            {t(
              isImage
                ? 'files.details.previewError'
                : 'files.details.previewUnavailable',
            )}
          </span>
        )}
      </button>

      <dl className="file-details__metadata">
        <dt>{t('files.columns.type')}</dt>
        <dd>{file.type}</dd>

        <dt>{t('files.columns.size')}</dt>
        <dd>{formatFileSize(file.size, intlLocale)}</dd>

        <dt>{t('files.columns.created')}</dt>
        <dd>{formatFileDate(file.created, intlLocale)}</dd>

        <dt>{t('files.details.code')}</dt>
        <dd>{file.code}</dd>
      </dl>

      <div className="file-details__actions">
        {url && (
          <a
            className="files-button"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('files.actions.open')}
          </a>
        )}

        <button
          type="button"
          className="files-button"
          onClick={download}
          disabled={!url || downloadStatus === 'downloading'}
        >
          {t(
            downloadStatus === 'downloading'
              ? 'files.details.downloading'
              : 'files.details.download',
          )}
        </button>
        {canRemove && (
          <button
            type="button"
            className="files-button files-button--danger"
            onClick={requestRemove}
          >
            {t('common.actions.delete')}
          </button>
        )}
      </div>

      {downloadStatus === 'error' && (
        <p role="alert">{t('files.details.downloadError')}</p>
      )}

      <label htmlFor={`${id}-link`}>{t('files.details.link')}</label>

      <div className="file-details__link-row">
        <input
          id={`${id}-link`}
          className="file-details__link"
          value={url ?? ''}
          readOnly
          onFocus={(event) => event.currentTarget.select()}
        />

        <button
          type="button"
          className="files-button file-details__copy-button"
          onClick={copyLink}
          disabled={!url || copyStatus === 'copying'}
          aria-label={t('files.details.copy')}
          title={t(
            copyStatus === 'copied'
              ? 'files.details.copied'
              : 'files.details.copy',
          )}
          data-copied={copyStatus === 'copied'}
        />
      </div>

      {copyStatus === 'error' && (
        <p role="alert">{t('files.details.copyError')}</p>
      )}
    </aside>
  )
}
