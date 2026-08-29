import Modal from '../../../../../shared/ui/modal/Modal'
import useSchemeProfileForm from './useSchemeProfileForm'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function SchemeProfileModal({ scheme, onClose, onSave, title }) {
  const { t } = useTranslation()
  const { state, presenter } = useSchemeProfileForm({
    scheme,
    onSave,
  })
  const errorKeys = {
    nameRequired: 'schemes.profileForm.errors.nameRequired',
    save: 'schemes.profileForm.errors.save',
  }

  const errorText =
    state.error?.message ||
    t(errorKeys[state.error?.code] || 'schemes.profileForm.errors.save')

  function handleSubmit(event) {
    event.preventDefault()
    presenter.submit()
  }

  return (
    <Modal isOpen title={title || t('schemes.profileForm.editTitle')} size="md">
      <form className="scheme-profile-form" onSubmit={handleSubmit}>
        <label>
          {t('schemes.profileForm.fields.name')}
          <input
            value={state.name}
            onChange={(event) => presenter.changeName(event.target.value)}
          />
        </label>

        <label>
          {t('schemes.profileForm.fields.description')}
          <textarea
            value={state.description}
            onChange={(event) =>
              presenter.changeDescription(event.target.value)
            }
          />
        </label>

        {state.error && (
          <p className="scheme-profile-form__error">{errorText}</p>
        )}

        <div className="scheme-profile-form__actions">
          <button type="button" onClick={onClose} disabled={state.isSaving}>
            {t('common.actions.cancel')}
          </button>

          <button type="submit" disabled={state.isSaving}>
            {state.isSaving
              ? t('common.status.saving')
              : t('common.actions.save')}
          </button>
        </div>
      </form>
    </Modal>
  )
}
