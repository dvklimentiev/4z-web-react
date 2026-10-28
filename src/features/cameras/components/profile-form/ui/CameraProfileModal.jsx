import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import Modal from '../../../../../shared/ui/modal/Modal'
import { useTranslation } from '../../../../../shared/lib/localization'
import CameraPreview from '../../preview/ui/CameraPreview'
import useCameraProfileForm from './useCameraProfileForm'
import './cameraProfileForm.css'

const INPUT_FIELDS = [
  { name: 'name', type: 'text' },
  { name: 'ip', type: 'text' },
  { name: 'port', type: 'number' },
  { name: 'path', type: 'text' },
  { name: 'login', type: 'text' },
  { name: 'password', type: 'password' },
]

const ERROR_KEYS = {
  context: 'cameras.errors.context',
  connection: 'cameras.errors.connection',
  timeout: 'cameras.errors.timeout',
  format: 'cameras.errors.format',
  load: 'cameras.form.errors.load',
  save: 'cameras.form.errors.save',
  create: 'cameras.form.errors.save',
  update: 'cameras.form.errors.save',
  nameRequired: 'cameras.form.errors.nameRequired',
  ipInvalid: 'cameras.form.errors.ipInvalid',
  portInvalid: 'cameras.form.errors.portInvalid',
  enabledRequired: 'cameras.form.errors.enabledRequired',
  404: 'cameras.form.errors.notFound',
  1001: 'cameras.form.errors.invalidData',
  1004: 'cameras.form.errors.save',
  1005: 'cameras.form.errors.save',
  1202: 'cameras.errors.unauthorized',
}

export default function CameraProfileModal({
  camerasManager,
  cameraId,
  equipmentId,
  equipmentUid,
  unitId,
  onClose,
  onSaved,
}) {
  const { t } = useTranslation()
  const dialogRef = useRef(null)

  const { state, presenter } = useCameraProfileForm({
    camerasManager,
    cameraId,
    equipmentId,
    unitId,
  })

  const title = t(
    cameraId === null ? 'cameras.form.createTitle' : 'cameras.form.editTitle',
  )

  const busy = state.isLoading || state.isSaving
  const error = state.loadError ?? state.submitError

  useEffect(() => {
    const previousFocus = document.activeElement
    dialogRef.current?.focus()

    return () => {
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus()
      }
    }
  }, [])

  function handleClose() {
    if (!state.isSaving) {
      onClose()
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      handleClose()
      return
    }

    if (event.key !== 'Tab') {
      return
    }

    const elements = Array.from(
      dialogRef.current.querySelectorAll(
        'button:not(:disabled), input:not(:disabled), ' +
          'select:not(:disabled), textarea:not(:disabled)',
      ),
    ).filter((element) => element.getClientRects().length > 0)

    const first = elements[0]
    const last = elements[elements.length - 1]
    const active = document.activeElement

    if (!first) {
      event.preventDefault()
    } else if (
      event.shiftKey &&
      (active === first || !elements.includes(active))
    ) {
      event.preventDefault()
      last.focus()
    } else if (
      !event.shiftKey &&
      (active === last || !elements.includes(active))
    ) {
      event.preventDefault()
      first.focus()
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    presenter.submit(onSaved)
  }

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
    >
      <Modal
        isOpen
        title={title}
        size="xl"
        overlayClassName="camera-profile-modal"
        onClose={state.isSaving ? undefined : handleClose}
        showDefaultAction={false}
      >
        <form
          className="camera-profile-form"
          onSubmit={handleSubmit}
          aria-busy={busy}
          autoComplete="off"
          noValidate
        >
          {state.isLoading && <p role="status">{t('cameras.form.loading')}</p>}

          {error && (
            <p className="camera-profile-form__error" role="alert">
              {t(ERROR_KEYS[error] ?? 'cameras.form.errors.save')}
            </p>
          )}

          {state.loadError && (
            <button type="button" onClick={() => presenter.load()}>
              {t('cameras.refresh')}
            </button>
          )}

          {state.isReady && (
            <div className="camera-profile-form__layout">
              <fieldset className="camera-profile-form__fields" disabled={busy}>
                {INPUT_FIELDS.map(({ name, type }) => (
                  <label key={name} className="camera-profile-form__field">
                    <span>
                      {t(
                        name === 'password' && cameraId !== null
                          ? 'cameras.form.newPassword'
                          : `cameras.form.fields.${name}`,
                      )}
                    </span>

                    <input
                      type={type}
                      name={name}
                      value={state.form[name]}
                      required={['name', 'ip', 'port'].includes(name)}
                      min={name === 'port' ? 1 : undefined}
                      max={name === 'port' ? 65535 : undefined}
                      step={name === 'port' ? 1 : undefined}
                      autoComplete={
                        name === 'password' ? 'new-password' : 'off'
                      }
                      onChange={(event) =>
                        presenter.changeField(name, event.target.value)
                      }
                    />
                  </label>
                ))}

                {cameraId !== null && (
                  <p className="camera-profile-form__hint">
                    {t('cameras.form.passwordHint')}
                  </p>
                )}

                <label className="camera-profile-form__field">
                  <span>{t('cameras.form.fields.description')}</span>
                  <textarea
                    rows={3}
                    value={state.form.description}
                    onChange={(event) =>
                      presenter.changeField('description', event.target.value)
                    }
                  />
                </label>

                <label className="camera-profile-form__field">
                  <span>{t('cameras.form.fields.enabled')}</span>
                  <select
                    value={
                      state.form.enabled === null
                        ? ''
                        : state.form.enabled
                          ? '1'
                          : '0'
                    }
                    onChange={(event) =>
                      presenter.changeField(
                        'enabled',
                        event.target.value === '1',
                      )
                    }
                  >
                    <option value="" disabled>
                      —
                    </option>
                    <option value="1">{t('cameras.enabled')}</option>
                    <option value="0">{t('cameras.disabled')}</option>
                  </select>
                </label>
              </fieldset>

              <CameraPreview
                key={`${cameraId ?? 'new'}:${equipmentUid ?? ''}`}
                cameraId={cameraId}
                equipmentUid={equipmentUid}
                disabled={state.isSaving}
              />
            </div>
          )}

          <div className="camera-profile-form__actions">
            <button
              type="button"
              onClick={handleClose}
              disabled={state.isSaving}
            >
              {t('common.actions.cancel')}
            </button>

            <button type="submit" disabled={busy || !state.isReady}>
              {t(
                state.isSaving ? 'common.status.saving' : 'common.actions.save',
              )}
            </button>
          </div>
        </form>
      </Modal>
    </div>,
    document.body,
  )
}
