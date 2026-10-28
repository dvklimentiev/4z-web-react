import { useTranslation } from '../../../../../shared/lib/localization'
import useMalfunctionCreateForm from './useMalfunctionCreateForm'
import ImportanceLevelPicker from '../../../../../shared/ui/importance-level-picker/ImportanceLevelPicker'
import MalfunctionDatePicker from './MalfunctionDatePicker'
import './malfunctionCreateForm.css'

export default function MalfunctionCreateForm({
  isActive,
  unitId,
  equipmentId,
  onSuccess,
  onCancel,
}) {
  const { t, locale } = useTranslation()

  const {
    form,
    typeOptions,
    isTypesLoading,
    isSending,
    typesError,
    submitError,
    changeField,
    submit,
  } = useMalfunctionCreateForm({
    isActive,
    unitId,
    equipmentId,
  })

  if (!isActive) {
    return null
  }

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
    typeRequired: 'malfunctions.errors.typeRequired',
    nameRequired: 'malfunctions.errors.nameRequired',
    descriptionRequired: 'malfunctions.errors.descriptionRequired',
    levelInvalid: 'malfunctions.errors.levelInvalid',
    invalidDate: 'malfunctions.errors.invalidDate',
    create: 'malfunctions.errors.create',
    invalidUnit: 'malfunctions.errors.invalidUnit',
    invalidEquipment: 'malfunctions.errors.invalidEquipment',
  }

  const submitErrorText =
    submitError?.message ||
    t(submitErrorKeys[submitError?.code] || 'malfunctions.errors.create')

  return (
    <form className="malfunction-create-form" onSubmit={handleSubmit}>
      <h3>{t('malfunctions.create.title')}</h3>

      <label>
        {t('malfunctions.create.fields.type')}

        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          disabled={isTypesLoading || Boolean(typesError)}
          required
        >
          <option value="">
            {isTypesLoading
              ? t('malfunctions.create.typesLoading')
              : t('malfunctions.create.typePlaceholder')}
          </option>

          {typeOptions.map((type) => (
            <option key={type.id} value={type.id}>
              {type.name}
              {type.level !== null ? ` — ${type.level}` : ''}
            </option>
          ))}
        </select>
      </label>

      {typesError && (
        <p className="malfunction-create-form__error" role="alert">
          {typesError.message || t('malfunctions.errors.typesLoad')}
        </p>
      )}

      {!isTypesLoading && !typesError && typeOptions.length === 0 && (
        <p className="malfunction-create-form__hint">
          {t('malfunctions.create.typesEmpty')}
        </p>
      )}

      <label>
        {t('malfunctions.create.fields.name')}

        <input name="name" value={form.name} onChange={handleChange} required />
      </label>

      <label>
        {t('malfunctions.create.fields.description')}

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows="4"
          required
        />
      </label>

      <div className="malfunction-create-form__field">
        <span className="malfunction-create-form__field-label">
          {t('malfunctions.create.fields.level')}
        </span>

        <ImportanceLevelPicker
          value={form.level}
          label={t('malfunctions.create.fields.level')}
          disabled={isSending}
          onChange={(value) => changeField('level', value)}
        />
      </div>

      <div className="malfunction-create-form__field">
        <label
          className="malfunction-create-form__field-label"
          htmlFor="malfunction-date"
        >
          {t('malfunctions.create.fields.date')}
        </label>

        <MalfunctionDatePicker
          id="malfunction-date"
          value={form.date}
          locale={locale}
          placeholder={t('malfunctions.create.datePlaceholder')}
          timeCaption={t('malfunctions.create.timeCaption')}
          onChange={(value) => changeField('date', value)}
        />
      </div>

      <label>
        {t('malfunctions.create.fields.state')}

        <select name="state" value={form.state} onChange={handleChange}>
          <option value="DETECTED">{t('malfunctions.states.detected')}</option>

          <option value="IN_PROGRESS">
            {t('malfunctions.states.inProgress')}
          </option>
        </select>
      </label>

      {submitError && (
        <p className="malfunction-create-form__error" role="alert">
          {submitErrorText}
        </p>
      )}

      <div className="malfunction-create-form__actions">
        <button type="button" onClick={onCancel}>
          {t('malfunctions.create.cancel')}
        </button>

        <button
          type="submit"
          disabled={
            isSending ||
            isTypesLoading ||
            Boolean(typesError) ||
            !form.type ||
            !form.name.trim() ||
            !form.description.trim() ||
            form.level === ''
          }
        >
          {isSending
            ? t('malfunctions.create.sending')
            : t('malfunctions.create.submit')}
        </button>
      </div>
    </form>
  )
}
