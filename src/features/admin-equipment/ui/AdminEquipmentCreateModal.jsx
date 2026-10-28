import { useId } from 'react'
import { useTranslation } from '../../../shared/lib/localization'
import { getAdminEquipmentErrorText } from './equipmentPresentation'

export default function AdminEquipmentCreateModal({
  viewModel,
  modelOptions,
  onSubmit,
}) {
  const { t } = useTranslation()
  const titleId = useId()

  const {
    isCreateOpen,
    createForm,
    isCreating,
    createError,
    closeCreateModal,
    changeCreateField,
    generateCreateUid,
  } = viewModel

  const errorText = getAdminEquipmentErrorText(
    createError,
    'adminEquipmentCreate',
    t,
  )

  if (!isCreateOpen) return null

  function handleChange(event) {
    const { name, value } = event.target
    changeCreateField(name, value)
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit()
  }

  return (
    <div className="admin-equipment-modal">
      <div
        className="admin-equipment-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <h2 id={titleId}>{t('adminEquipment.modals.add')}</h2>

        {errorText && (
          <div className="admin-equipment-page__error" role="alert">
            {errorText}
          </div>
        )}

        <form className="admin-equipment-form" onSubmit={handleSubmit}>
          <div className="admin-equipment-form__uin">
            <label>
              UIN
              <input
                name="uid"
                value={createForm.uid}
                placeholder="UIN"
                readOnly
              />
            </label>

            <button
              type="button"
              onClick={generateCreateUid}
              disabled={isCreating || Boolean(createForm.uid)}
            >
              {t('adminEquipment.actions.generateUin')}
            </button>
          </div>

          <label>
            {t('adminEquipment.fields.model')}
            <select
              name="model"
              value={createForm.model}
              onChange={handleChange}
              disabled={isCreating}
            >
              <option value="all">
                {t('adminEquipment.options.selectModel')}
              </option>

              {modelOptions.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name ||
                    t('adminEquipment.fallbacks.model', {
                      id: item.id,
                    })}
                </option>
              ))}
            </select>
          </label>

          <label>
            {t('adminEquipment.fields.manufactureDate')}
            <input
              type="date"
              name="date_made"
              value={createForm.date_made}
              onChange={handleChange}
              disabled={isCreating}
            />
          </label>

          <label>
            {t('adminEquipment.fields.saleDate')}
            <input
              type="date"
              name="date_distrib"
              value={createForm.date_distrib}
              onChange={handleChange}
              disabled={isCreating}
            />
          </label>

          <div className="admin-equipment-form__actions">
            <button type="submit" disabled={isCreating || !createForm.uid}>
              {isCreating
                ? t('adminEquipment.actions.creating')
                : t('adminEquipment.actions.create')}
            </button>

            <button
              type="button"
              onClick={closeCreateModal}
              disabled={isCreating}
            >
              {t('common.actions.close')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
