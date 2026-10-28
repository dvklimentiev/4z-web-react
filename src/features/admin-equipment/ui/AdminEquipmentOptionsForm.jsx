import { useTranslation } from '../../../shared/lib/localization'
import { getAdminEquipmentErrorText } from './equipmentPresentation'

export default function AdminEquipmentOptionsForm({ viewModel }) {
  const { t } = useTranslation()

  const {
    optionsForm,
    isOptionsSaving,
    optionsError,
    changeOptionsField,
    saveOptions,
  } = viewModel

  const errorText = getAdminEquipmentErrorText(
    optionsError,
    'adminEquipmentOptionsSave',
    t,
  )

  function handleChange(event) {
    const { name, value } = event.target
    changeOptionsField(name, value)
  }

  function handleSubmit(event) {
    event.preventDefault()
    saveOptions()
  }

  return (
    <form
      className="admin-equipment-form"
      onSubmit={handleSubmit}
      aria-busy={isOptionsSaving}
    >
      {errorText && (
        <div className="admin-equipment-page__error" role="alert">
          {errorText}
        </div>
      )}

      <label>
        {t('adminEquipment.fields.name')}
        <input
          name="name"
          value={optionsForm.name}
          onChange={handleChange}
          disabled={isOptionsSaving}
        />
      </label>

      <label>
        {t('adminEquipment.fields.description')}
        <input
          name="description"
          value={optionsForm.description}
          onChange={handleChange}
          disabled={isOptionsSaving}
        />
      </label>

      <label>
        {t('adminEquipment.fields.location')}
        <input
          name="location"
          value={optionsForm.location}
          onChange={handleChange}
          disabled={isOptionsSaving}
        />
      </label>

      <div className="admin-equipment-form__actions">
        <button type="submit" disabled={isOptionsSaving}>
          {isOptionsSaving
            ? t('common.status.saving')
            : t('common.actions.save')}
        </button>
      </div>
    </form>
  )
}
