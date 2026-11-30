import { useEffect, useId, useRef, useState } from 'react'
import Modal from '../../../shared/ui/modal/Modal'
import { useTranslation } from '../../../shared/lib/localization'
import { formatFileSize } from './filePresentation'
import './fileUploadModal.css'

const errorKeys = {
  FILE_EMPTY: 'empty',
  FILE_IMAGE_REQUIRED: 'imageRequired',
  FILE_READ_FAILED: 'read',
  FILES_REQUEST_TIMEOUT: 'uncertain',
  FILE_UPLOAD_UNCONFIRMED: 'uncertain',
}

function isFileDrag(event) {
  return Array.from(event.dataTransfer?.types ?? []).includes('Files')
}

function UploadIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 16V4m-4 4 4-4 4 4" />
      <path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
    </svg>
  )
}

function fileExtension(file) {
  if (!file.name.includes('.')) return 'FILE'

  return file.name.split('.').pop().slice(0, 4).toUpperCase() || 'FILE'
}

export default function FileUploadModalView({ viewModel }) {
  const { t, intlLocale } = useTranslation()
  const hintId = useId()
  const inputRef = useRef(null)
  const dragDepth = useRef(0)
  const [isDragging, setIsDragging] = useState(false)

  const {
    isOpen,
    imagesOnly,
    rows,
    isUploading,
    limits,
    completedCount,
    readyCount,
    totalSize,
    canSubmit,
    close,
    selectFiles,
    changeBaseName,
    removeFile,
    submit,
  } = viewModel

  const allUploaded =
    rows.length > 0 && completedCount === rows.length && !isUploading

  useEffect(() => {
    if (!isOpen) return

    function preventFileNavigation(event) {
      if (isFileDrag(event)) event.preventDefault()
    }

    window.addEventListener('dragover', preventFileNavigation)
    window.addEventListener('drop', preventFileNavigation)

    return () => {
      window.removeEventListener('dragover', preventFileNavigation)
      window.removeEventListener('drop', preventFileNavigation)
    }
  }, [isOpen])

  function handleClose() {
    if (isUploading) return

    dragDepth.current = 0
    setIsDragging(false)
    close()
  }

  function handleDragEnter(event) {
    if (!isFileDrag(event)) return

    event.preventDefault()

    if (isUploading) return

    dragDepth.current += 1
    setIsDragging(true)
  }

  function handleDragLeave(event) {
    event.preventDefault()

    dragDepth.current = Math.max(0, dragDepth.current - 1)

    if (dragDepth.current === 0) setIsDragging(false)
  }

  function handleDrop(event) {
    event.preventDefault()
    event.stopPropagation()

    dragDepth.current = 0
    setIsDragging(false)

    if (!isUploading) selectFiles(event.dataTransfer.files)
  }

  function describeError(error) {
    const code = String(error.code)

    if (code === 'FILE_TOO_LARGE') {
      return Number.isFinite(error.limit)
        ? t('files.upload.errors.tooLargeWithLimit', {
            limit: formatFileSize(error.limit, intlLocale),
          })
        : t('files.upload.errors.tooLarge')
    }

    if (code === '1410' || code === 'FORBIDDEN') {
      return t('files.upload.errors.denied')
    }

    return errorKeys[code]
      ? t(`files.upload.errors.${errorKeys[code]}`)
      : error.message || t('files.upload.errors.failed')
  }

  const summary = allUploaded
    ? t('files.upload.success')
    : isUploading || (rows.length > 0 && readyCount === 0)
      ? t('files.upload.summary', {
          count: completedCount,
          total: rows.length,
        })
      : readyCount > 0
        ? t('files.upload.readySummary', { count: readyCount })
        : t('files.upload.emptySelection')

  return (
    <Modal
      isOpen={isOpen}
      title={t('files.upload.title')}
      onClose={isUploading ? undefined : handleClose}
      showDefaultAction={false}
      size="lg"
      overlayClassName="files-upload-modal files-upload-modal--modern"
    >
      <form
        className="files-upload-form"
        onSubmit={(event) => {
          event.preventDefault()
          submit()
        }}
      >
        <p className="files-upload-intro">
          {t(
            imagesOnly
              ? 'files.upload.descriptionImages'
              : 'files.upload.descriptionFiles',
          )}
        </p>

        <div>
          <input
            ref={inputRef}
            type="file"
            multiple
            hidden
            accept={imagesOnly ? 'image/*' : undefined}
            disabled={isUploading}
            onChange={(event) => {
              selectFiles(event.currentTarget.files)
              event.currentTarget.value = ''
            }}
          />

          <button
            type="button"
            className="files-upload-dropzone"
            data-dragging={isDragging}
            disabled={isUploading}
            aria-describedby={hintId}
            onClick={() => inputRef.current?.click()}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={(event) => {
              if (!isFileDrag(event)) return

              event.preventDefault()
              event.dataTransfer.dropEffect = isUploading ? 'none' : 'copy'
            }}
            onDrop={handleDrop}
          >
            <span className="files-upload-dropzone__icon">
              <UploadIcon />
            </span>

            <span className="files-upload-dropzone__title">
              {t(
                isDragging
                  ? 'files.upload.dropActive'
                  : 'files.upload.dropTitle',
              )}
            </span>

            <span className="files-upload-dropzone__hint">
              {t('files.upload.dropHint')}
            </span>

            <span className="files-upload-dropzone__action">
              {t(rows.length ? 'files.upload.addMore' : 'files.upload.choose')}
            </span>
          </button>

          <p id={hintId} className="files-upload-limits">
            {t(imagesOnly ? 'files.upload.imageLimit' : 'files.upload.limits', {
              image: formatFileSize(limits.image, intlLocale),
              other: formatFileSize(limits.other, intlLocale),
            })}
          </p>
        </div>

        {rows.length > 0 && (
          <section className="files-upload-selection">
            <div className="files-upload-selection__header">
              <h3>{t('files.upload.selected')}</h3>
              <span className="files-upload-count">{rows.length}</span>

              <span className="files-upload-total">
                {formatFileSize(totalSize, intlLocale)}
              </span>
            </div>

            <ul className="files-upload-list" aria-busy={isUploading}>
              {rows.map((row) => {
                const removable = ['ready', 'error'].includes(row.status)

                return (
                  <li key={row.id} data-status={row.status}>
                    <span className="files-upload-file-icon" aria-hidden="true">
                      {fileExtension(row.file)}
                    </span>

                    <div className="files-upload-row__body">
                      {row.status === 'ready' ? (
                        <label className="files-upload-name">
                          <span>{t('files.upload.nameLabel')}</span>

                          <span className="files-upload-name__field">
                            <input
                              type="text"
                              value={row.baseName}
                              title={row.file.name}
                              aria-label={t('files.upload.nameFor', {
                                name: row.file.name,
                              })}
                              aria-invalid={row.invalidName}
                              disabled={isUploading}
                              onChange={(event) =>
                                changeBaseName(row.id, event.target.value)
                              }
                            />
                            {row.extension && <span>{row.extension}</span>}
                          </span>
                        </label>
                      ) : (
                        <strong title={row.uploadName}>{row.uploadName}</strong>
                      )}

                      {row.invalidName && (
                        <p className="files-upload-error">
                          {t('files.upload.invalidName')}
                        </p>
                      )}

                      <span className="files-upload-row__size">
                        {formatFileSize(row.file.size, intlLocale)}
                      </span>

                      {row.error && (
                        <p role="alert" className="files-upload-error">
                          {describeError(row.error)}
                        </p>
                      )}
                    </div>

                    <span
                      className="files-upload-status"
                      data-status={row.invalidName ? 'error' : row.status}
                    >
                      <i aria-hidden="true" />
                      {t(
                        `files.upload.status.${row.invalidName ? 'error' : row.status}`,
                      )}
                    </span>

                    {removable ? (
                      <button
                        type="button"
                        className="files-upload-row__remove"
                        disabled={isUploading}
                        onClick={() => removeFile(row.id)}
                        aria-label={t('files.upload.removeFromQueue', {
                          name: row.uploadName || row.file.name,
                        })}
                        title={t('files.upload.removeFromQueue', {
                          name: row.uploadName || row.file.name,
                        })}
                      >
                        ×
                      </button>
                    ) : (
                      <span
                        className="files-upload-row__spacer"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
        )}

        <footer className="files-upload-footer">
          <div
            className="files-upload-summary"
            data-complete={allUploaded}
            role="status"
          >
            {summary}
          </div>

          <div className="files-upload-footer__buttons">
            {!allUploaded && (
              <button
                type="button"
                className="files-button"
                onClick={handleClose}
                disabled={isUploading}
              >
                {t('common.actions.close')}
              </button>
            )}

            {allUploaded ? (
              <button
                type="button"
                className="files-button files-upload-submit"
                onClick={handleClose}
              >
                {t('files.upload.done')}
              </button>
            ) : (
              <button
                type="submit"
                className="files-button files-upload-submit"
                disabled={!canSubmit}
              >
                {isUploading && (
                  <span className="files-upload-spinner" aria-hidden="true" />
                )}

                {t(
                  isUploading
                    ? 'files.upload.sending'
                    : readyCount > 0
                      ? 'files.upload.submitCount'
                      : 'files.upload.submit',
                  {
                    count: readyCount,
                  },
                )}
              </button>
            )}
          </div>
        </footer>
      </form>
    </Modal>
  )
}
