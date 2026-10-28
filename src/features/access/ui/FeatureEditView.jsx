import { useId } from 'react'
import Modal from '../../../shared/ui/modal/Modal'
import { useTranslation } from '../../../shared/lib/localization'

const fields = [
  { name: 'name', label: 'accessFeatures.name' },
  { name: 'fullName', label: 'accessFeatures.fullName' },
  {
    name: 'description',
    label: 'accessFeatures.description',
    multiline: true,
  },
]

export default function FeatureEditView({ viewModel: vm }) {
  const { t } = useTranslation()
  const prefix = useId()

  const errorText = vm.error
    ? vm.error.code === 1410
      ? t('accessFeatureEdit.denied')
      : vm.error.code === 1402
        ? t('accessFeatureEdit.notFound')
        : vm.error.code === 'FEATURE_UPDATE_UNCONFIRMED'
          ? t('accessFeatureEdit.unconfirmed')
          : vm.error.message || t('accessFeatureEdit.failed')
    : ''

  function handleSubmit(event) {
    event.preventDefault()
    vm.submit()
  }

  return (
    <>
      {vm.permissionError && (
        <p role="alert" className="access-message access-message--error">
          {t('accessFeatureEdit.permissionError')}
        </p>
      )}

      {vm.notice && !vm.isOpen && (
        <p
          role={vm.notice === 'saved' ? 'status' : 'alert'}
          className={
            vm.notice === 'saved'
              ? 'access-message'
              : 'access-message access-message--error'
          }
        >
          {t(`accessFeatureEdit.${vm.notice}`)}
        </p>
      )}

      {vm.isOpen && (
        <Modal
          isOpen
          size="md"
          title={t('accessFeatureEdit.title')}
          overlayClassName="access-feature-modal"
          showDefaultAction={false}
          onClose={vm.isSaving ? undefined : vm.close}
        >
          <form
            className="access-feature-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <p id={`${prefix}-hint`} className="access-message">
              {t('accessFeatureEdit.nameHint')}
            </p>

            <fieldset
              className="access-feature-form__fields"
              disabled={vm.locked}
            >
              {fields.map((field) => {
                const id = `${prefix}-${field.name}`
                const error = vm.validationErrors[field.name]

                const control = {
                  id,
                  className: 'access-input',
                  value: vm.values[field.name],
                  onChange: (event) =>
                    vm.change(field.name, event.target.value),
                  'aria-invalid': Boolean(error),
                  'aria-describedby': error
                    ? `${id}-error`
                    : field.name === 'name'
                      ? `${prefix}-hint`
                      : undefined,
                }

                return (
                  <div key={field.name}>
                    <label className="access-field" htmlFor={id}>
                      <span>{t(field.label)}</span>

                      {field.multiline ? (
                        <textarea {...control} rows={4} />
                      ) : (
                        <input
                          {...control}
                          type="text"
                          maxLength={255}
                          readOnly={field.name === 'name'}
                        />
                      )}
                    </label>

                    {error && (
                      <p
                        id={`${id}-error`}
                        role="alert"
                        className="access-message access-message--error"
                      >
                        {t(error)}
                      </p>
                    )}
                  </div>
                )
              })}
            </fieldset>

            {vm.error && (
              <p role="alert" className="access-message access-message--error">
                {errorText}
              </p>
            )}

            <div className="access-form-actions">
              <button
                type="button"
                className="access-button"
                disabled={vm.isSaving}
                onClick={vm.close}
              >
                {t('common.actions.cancel')}
              </button>

              {vm.canUpdate && (
                <button
                  type="submit"
                  className="access-button access-button--primary"
                  disabled={!vm.canSave}
                >
                  {t(
                    vm.isSaving
                      ? 'common.status.saving'
                      : 'common.actions.save',
                  )}
                </button>
              )}
            </div>
          </form>
        </Modal>
      )}
    </>
  )
}
