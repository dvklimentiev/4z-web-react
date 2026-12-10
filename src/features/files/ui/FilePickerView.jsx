import { useEffect, useId, useRef } from 'react'
import { useTranslation } from '../../../shared/lib/localization'
import FilesListView from './FilesListView'
import { formatFileSize } from './filePresentation'
import FileUploadModalView from './FileUploadModalView'
import './files.css'
import './filePicker.css'

export default function FilePickerView({ viewModel }) {
  const { t, intlLocale } = useTranslation()
  const id = useId()
  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  const {
    category,
    access,
    list,
    selectedFile,
    error,
    isSelecting,
    canConfirm,
    selectFile,
    confirm,
    cancel,
    canUpload,
    upload,
    openUpload,
  } = viewModel

  const imagesOnly = category === 'image'

  useEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow

    if (!dialog.open) dialog.showModal()

    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="file-picker-dialog"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
      onKeyDown={(event) => event.stopPropagation()}
      onKeyUp={(event) => event.stopPropagation()}
      onCancel={(event) => {
        event.preventDefault()
        cancel()
      }}
    >
      <header className="file-picker__header">
        <div>
          <h2 id={`${id}-title`}>
            {t(
              imagesOnly ? 'files.picker.imageTitle' : 'files.picker.fileTitle',
            )}
          </h2>

          <p id={`${id}-description`}>{t('files.picker.description')}</p>
        </div>

        <button
          ref={closeRef}
          type="button"
          className="files-button"
          onClick={cancel}
          disabled={isSelecting}
          aria-label={t('common.actions.close')}
        >
          ×
        </button>
      </header>

      <div className="file-picker__body">
        {access.isLoading && (
          <p role="status">{t('files.status.checkingAccess')}</p>
        )}

        {!access.isLoading && !access.isAllowed && (
          <div>
            <p role="alert">
              {access.error
                ? access.error.message || t('files.errors.access')
                : t('files.errors.denied')}
            </p>

            <button
              type="button"
              className="files-button"
              onClick={access.reload}
            >
              {t('common.actions.retry')}
            </button>
          </div>
        )}

        {access.isAllowed && (
          <fieldset className="file-picker__collection" disabled={isSelecting}>
            <FilesListView
              viewModel={list}
              showPreview={imagesOnly}
              onSelect={selectFile}
              selectedCode={selectedFile?.code}
            />
          </fieldset>
        )}
      </div>

      <footer className="file-picker__footer">
        <div className="file-picker__selection">
          {selectedFile ? (
            <>
              <strong title={selectedFile.name}>{selectedFile.name}</strong>

              <span>{formatFileSize(selectedFile.size, intlLocale)}</span>
            </>
          ) : (
            <span>{t('files.picker.noSelection')}</span>
          )}

          {error && (
            <p role="alert" className="file-picker__error">
              {error.message || t('files.picker.applyError')}
            </p>
          )}
        </div>

        <div className="file-picker__actions">
          {canUpload && (
            <button
              type="button"
              className="files-button"
              onClick={openUpload}
              disabled={isSelecting || upload.isOpen}
            >
              {t('files.upload.submit')}
            </button>
          )}
          <button
            type="button"
            className="files-button"
            onClick={cancel}
            disabled={isSelecting || upload.isOpen}
          >
            {t('common.actions.cancel')}
          </button>

          <button
            type="button"
            className="files-button file-picker__confirm"
            onClick={confirm}
            disabled={!canConfirm}
          >
            {t(isSelecting ? 'files.picker.applying' : 'files.picker.select')}
          </button>
        </div>
      </footer>
      <FileUploadModalView viewModel={upload} />
    </dialog>
  )
}
