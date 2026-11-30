import { useEffect, useId, useRef } from 'react'
import { useTranslation } from '../../../shared/lib/localization'

export default function FileRemoveModalView({ viewModel }) {
  const { t } = useTranslation()
  const id = useId()
  const dialogRef = useRef(null)
  const cancelRef = useRef(null)

  const { file, error, isRemoving, blocked, cancel, confirm } = viewModel

  useEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow

    dialog.showModal()
    document.body.style.overflow = 'hidden'
    cancelRef.current?.focus()

    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])

  const denied = ['1410', 'FORBIDDEN'].includes(String(error?.code))

  const errorText = blocked
    ? t('files.remove.uncertain')
    : denied
      ? t('files.remove.denied')
      : error?.message || t('files.remove.failed')

  return (
    <dialog
      ref={dialogRef}
      className="file-remove-dialog"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-message ${id}-warning`}
      aria-busy={isRemoving}
      onCancel={(event) => {
        event.preventDefault()
        cancel()
      }}
    >
      <h2 id={`${id}-title`}>{t('files.remove.title')}</h2>

      <p id={`${id}-message`}>
        {t('files.remove.message', { name: file.name })}
      </p>

      <p id={`${id}-warning`}>{t('files.remove.warning')}</p>

      {error && <p role="alert">{errorText}</p>}

      <div className="file-remove-dialog__actions">
        <button
          ref={cancelRef}
          type="button"
          className="files-button"
          onClick={cancel}
          disabled={isRemoving}
        >
          {t('common.actions.cancel')}
        </button>

        <button
          type="button"
          className="files-button files-button--danger"
          onClick={confirm}
          disabled={isRemoving || blocked}
        >
          {t(isRemoving ? 'files.remove.removing' : 'common.actions.delete')}
        </button>
      </div>
    </dialog>
  )
}
