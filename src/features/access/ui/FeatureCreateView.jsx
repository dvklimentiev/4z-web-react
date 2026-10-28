import { useId } from 'react'
import Modal from '../../../shared/ui/modal/Modal'
import { useTranslation } from '../../../shared/lib/localization'
import useFeatureCreateViewModel from '../viewmodel/useFeatureCreateViewModel'
import FeatureGroupsPickerView from './FeatureGroupsPickerView'
import FeatureGroupOutcomeView from './FeatureGroupOutcomeView'

const fields = [
  { name: 'name', label: 'accessFeatures.name' },
  { name: 'fullName', label: 'accessFeatures.fullName' },
  {
    name: 'description',
    label: 'accessFeatures.description',
    multiline: true,
  },
]

const errorKeys = {
  1401: 'invalid',
  1409: 'rejected',
  1410: 'denied',
  FEATURE_NAME_EXISTS: 'exists',
  FEATURE_CREATE_UNCONFIRMED: 'unconfirmed',
  FEATURE_GROUP_ASSIGN_DENIED: 'groups.denied',
  FEATURE_GROUPS_UNAVAILABLE: 'groups.unavailable',
}

export default function FeatureCreateView({ viewModel }) {
  const { t } = useTranslation()
  const prefix = useId()

  const vm = useFeatureCreateViewModel({
    featuresApi: viewModel.featuresApi,
    featureGroupsApi: viewModel.featureGroupsApi,
    permissionsApi: viewModel.permissionsApi,
    groups: viewModel.groups,
    groupsLoading: viewModel.groupsLoading,
    groupsError: viewModel.groupsError,
    revision: viewModel.revision,
    onCreated: viewModel.reload,
  })

  const errorText = vm.error
    ? errorKeys[vm.error.code]
      ? t(`accessFeatureForm.${errorKeys[vm.error.code]}`)
      : vm.error.message || t('accessFeatureForm.failed')
    : ''

  function handleSubmit(event) {
    event.preventDefault()
    vm.submit()
  }

  return (
    <>
      <header className="access-section__header">
        <h2 className="access-section__title">{t('accessFeatures.title')}</h2>

        <div className="access-form-actions">
          {viewModel.groupCreate.canCreate && (
            <button
              type="button"
              className="access-button"
              disabled={!viewModel.groupCreate.canOpen}
              onClick={viewModel.groupCreate.open}
            >
              {t('accessFeatureGroupForm.create')}
            </button>
          )}

          {vm.canCreate && (
            <button
              type="button"
              className="access-button access-button--primary"
              disabled={!vm.canOpen}
              onClick={vm.open}
            >
              {t('accessFeatureForm.create')}
            </button>
          )}
        </div>
      </header>

      {vm.permissionError && (
        <p role="alert" className="access-message access-message--error">
          {t('accessFeatureForm.permissionError')}
        </p>
      )}

      {vm.notice && (
        <p
          role={vm.notice === 'created' ? 'status' : 'alert'}
          className={
            vm.notice === 'created'
              ? 'access-message'
              : 'access-message access-message--error'
          }
        >
          {t(`accessFeatureForm.${vm.notice}`)}
        </p>
      )}

      {!vm.isOpen && <FeatureGroupOutcomeView viewModel={vm} />}

      {vm.isOpen && (
        <Modal
          isOpen
          title={t('accessFeatureForm.title')}
          size="md"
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
              {t('accessFeatureForm.nameHint')}
            </p>

            <fieldset
              className="access-feature-form__fields"
              disabled={vm.locked}
            >
              {fields.map((field) => {
                const error = vm.validationErrors[field.name]
                const id = `${prefix}-${field.name}`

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
                          autoComplete="off"
                          maxLength={255}
                          required={field.name === 'name'}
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

            <FeatureGroupsPickerView viewModel={vm} />
            <FeatureGroupOutcomeView viewModel={vm} />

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
                {t(
                  vm.outcome ? 'common.actions.close' : 'common.actions.cancel',
                )}
              </button>

              {vm.canCreate && !vm.outcome && (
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
