import { useTranslation } from '../../../../../shared/lib/localization'
import ImportanceLevelPicker from '../../../../../shared/ui/importance-level-picker/ImportanceLevelPicker'
import useMalfunctionTypeCreateForm from './useMalfunctionTypeCreateForm'
import './malfunctionTypeCreateForm.css'

export default function MalfunctionTypeCreateForm({
  unitId,
  typeId = null,
  onSuccess,
  onCancel,
}) {
  const { t } = useTranslation()

  const isEditing = typeId !== null

  const {
    form,
    isLoading,
    isSending,
    loadError,
    submitError,
    changeField,
    submit,
  } = useMalfunctionTypeCreateForm({
    unitId,
    typeId,
  })

  function handleChange(event) {
    const { name, value } = event.target

    changeField(name, value)
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const createdId = await submit()

    if (createdId !== null) {
      onSuccess?.(createdId)
    }
  }

  const submitErrorKeys = {
    invalidUnit: 'malfunctionTypes.errors.invalidUnit',
    nameRequired: 'malfunctionTypes.errors.nameRequired',
    levelInvalid: 'malfunctionTypes.errors.levelInvalid',
    create: 'malfunctionTypes.errors.create',
    invalidId: 'malfunctionTypes.errors.invalidId',
    update: 'malfunctionTypes.errors.update',
  }

  const submitErrorText =
    submitError?.message ||
    t(submitErrorKeys[submitError?.code] || 'malfunctionTypes.errors.create')

  const loadErrorText = loadError?.message || t('malfunctionTypes.errors.load')

  if (isLoading) {
    return (
      <div className="malfunction-type-create-form">
        <h3>{t('malfunctionTypes.edit.title')}</h3>

        <p className="malfunction-type-create-form__hint">
          {t('malfunctionTypes.edit.loading')}
        </p>
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="malfunction-type-create-form">
        <h3>{t('malfunctionTypes.edit.title')}</h3>

        <p className="malfunction-type-create-form__error" role="alert">
          {loadErrorText}
        </p>

        <div className="malfunction-type-create-form__actions">
          <button type="button" onClick={onCancel}>
            {t('malfunctionTypes.create.cancel')}
          </button>
        </div>
      </div>
    )
  }

  return (
    <form className="malfunction-type-create-form" onSubmit={handleSubmit}>
      <h3>
        {t(
          isEditing
            ? 'malfunctionTypes.edit.title'
            : 'malfunctionTypes.create.title',
        )}
      </h3>

      <label>
        {t('malfunctionTypes.create.fields.name')}

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          disabled={isSending}
          required
        />
      </label>

      <label>
        {t('malfunctionTypes.create.fields.description')}

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          disabled={isSending}
          rows="4"
        />
      </label>

      <div className="malfunction-type-create-form__field">
        <span className="malfunction-type-create-form__field-label">
          {t('malfunctionTypes.create.fields.level')}
        </span>

        <ImportanceLevelPicker
          value={form.level}
          label={t('malfunctionTypes.create.fields.level')}
          disabled={isSending}
          onChange={(value) => changeField('level', value)}
        />
      </div>

      {submitError && (
        <p className="malfunction-type-create-form__error" role="alert">
          {submitErrorText}
        </p>
      )}

      <div className="malfunction-type-create-form__actions">
        <button type="button" onClick={onCancel} disabled={isSending}>
          {t('malfunctionTypes.create.cancel')}
        </button>

        <button type="submit" disabled={isSending || !form.name.trim()}>
          {isSending
            ? t(
                isEditing
                  ? 'malfunctionTypes.edit.sending'
                  : 'malfunctionTypes.create.sending',
              )
            : t(
                isEditing
                  ? 'malfunctionTypes.edit.submit'
                  : 'malfunctionTypes.create.submit',
              )}
        </button>
      </div>
    </form>
  )
}
