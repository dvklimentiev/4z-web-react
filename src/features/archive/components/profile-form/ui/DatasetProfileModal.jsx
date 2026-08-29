import Modal from '../../../../../shared/ui/modal/Modal'
import useDatasetProfileForm from './useDatasetProfileForm'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function DatasetProfileModal({
  dataset = null,
  parent = null,
  title = null,
  onClose,
  onSave,
}) {
  const { t } = useTranslation()
  const { state, presenter } = useDatasetProfileForm({
    dataset,
    parent,
    onSave,
  })

  const errorKeys = {
    nameRequired: 'archive.profileForm.errors.nameRequired',
    invalidParent: 'archive.profileForm.errors.invalidParent',
    save: 'archive.profileForm.errors.save',
  }

  const errorText =
    state.error?.message ||
    t(errorKeys[state.error?.code] || 'archive.profileForm.errors.save')

  const modalTitle =
    title ??
    t(
      dataset
        ? 'archive.profileForm.editTitle'
        : 'archive.profileForm.createTitle',
    )

  function handleSubmit(event) {
    event.preventDefault()
    presenter.submit()
  }

  return (
    <Modal isOpen title={modalTitle} size="md">
      <form className="dataset-profile-form" onSubmit={handleSubmit}>
        {state.parentId != null && (
          <label>
            {t('archive.profileForm.fields.parent')}
            <span className="dataset-profile-form__parent">
              <input value={state.parentName} readOnly />

              <button
                type="button"
                title={t('archive.profileForm.removeParent')}
                aria-label={t('archive.profileForm.removeParent')}
                disabled={state.isSaving}
                onClick={() => presenter.clearParent()}
              >
                ×
              </button>
            </span>
          </label>
        )}

        <label>
          {t('archive.profileForm.fields.name')}
          <input
            value={state.name}
            disabled={state.isSaving}
            onChange={(event) => presenter.changeName(event.target.value)}
          />
        </label>

        <label>
          {t('archive.profileForm.fields.description')}
          <textarea
            value={state.description}
            disabled={state.isSaving}
            onChange={(event) =>
              presenter.changeDescription(event.target.value)
            }
          />
        </label>

        {state.error && (
          <p className="dataset-profile-form__error" role="alert">
            {errorText}
          </p>
        )}

        <div className="dataset-profile-form__actions">
          <button type="button" disabled={state.isSaving} onClick={onClose}>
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
