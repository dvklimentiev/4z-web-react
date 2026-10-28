import { useId } from 'react'
import Modal from '../../../shared/ui/modal/Modal'
import { useTranslation } from '../../../shared/lib/localization'

const errorKeys = {
  1401: 'invalid',
  1409: 'rejected',
  1410: 'denied',
  FEATURE_GROUP_NAME_EXISTS: 'exists',
  FEATURE_GROUP_CREATE_UNCONFIRMED: 'unconfirmed',
  GROUP_ADD_DENIED: 'addDenied',
  GROUP_OPTIONS_UNAVAILABLE: 'optionsError',
}

export default function FeatureGroupCreateView({ viewModel: vm }) {
  const { t } = useTranslation()
  const prefix = useId()

  const errorText = vm.error
    ? errorKeys[vm.error.code]
      ? t(`accessFeatureGroupForm.${errorKeys[vm.error.code]}`)
      : vm.error.message || t('accessFeatureGroupForm.failed')
    : ''

  function handleSubmit(event) {
    event.preventDefault()
    vm.submit()
  }

  return (
    <>
      {vm.permissionError && (
        <p role="alert" className="access-message access-message--error">
          {t('accessFeatureGroupForm.permissionError')}
        </p>
      )}

      {vm.notice && !vm.isOpen && (
        <p
          role={vm.notice === 'created' ? 'status' : 'alert'}
          className="access-message"
        >
          {t(`accessFeatureGroupForm.${vm.notice}`)}
        </p>
      )}

      {!vm.isOpen && <GroupResult vm={vm} />}

      {vm.isOpen && (
        <Modal
          isOpen
          size="md"
          title={t('accessFeatureGroupForm.title')}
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
              {t('accessFeatureGroupForm.hint')}
            </p>

            <fieldset
              className="access-feature-form__fields"
              disabled={vm.locked}
            >
              {['name', 'fullName'].map((field) => {
                const id = `${prefix}-${field}`
                const error = vm.validationErrors[field]

                return (
                  <div key={field}>
                    <label className="access-field" htmlFor={id}>
                      <span>{t(`accessFeatures.${field}`)}</span>

                      <input
                        id={id}
                        type="text"
                        className="access-input"
                        value={vm.values[field]}
                        maxLength={255}
                        required={field === 'name'}
                        aria-invalid={Boolean(error)}
                        aria-describedby={
                          error
                            ? `${id}-error`
                            : field === 'name'
                              ? `${prefix}-hint`
                              : undefined
                        }
                        onChange={(event) =>
                          vm.change(field, event.target.value)
                        }
                      />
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

            {!vm.outcome && <GroupActions vm={vm} />}
            <GroupResult vm={vm} />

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

function GroupActions({ vm }) {
  const { t } = useTranslation()

  return (
    <fieldset className="access-feature-groups" disabled={vm.locked}>
      <legend>{t('accessFeatureGroupForm.actions')}</legend>

      <p className="access-message">
        {t('accessFeatureGroupForm.actionsHint')}
      </p>

      {vm.selectedIds.length > 0 && (
        <button type="button" className="access-button" onClick={vm.clear}>
          {t('accessFeatureGroupForm.clear')}
        </button>
      )}

      {vm.addPermissionLoading || vm.featuresLoading ? (
        <p role="status">{t('common.status.loading')}</p>
      ) : vm.addPermissionError ? (
        <p role="alert">{t('accessFeatureGroupForm.optionsError')}</p>
      ) : !vm.canAdd ? (
        <p>{t('accessFeatureGroupForm.addDenied')}</p>
      ) : vm.featuresError ? (
        <p role="alert">{t('accessFeatureGroupForm.optionsError')}</p>
      ) : (
        <>
          <label className="access-field">
            <span>{t('accessFeatures.search')}</span>

            <input
              type="search"
              className="access-input"
              value={vm.search}
              onChange={(event) => vm.changeSearch(event.target.value)}
            />
          </label>

          <p>
            {t('accessFeatureGroupForm.selected', {
              count: vm.selectedIds.length,
            })}
          </p>

          <div className="access-feature-groups__list">
            {vm.items.length === 0 ? (
              <p>{t('accessFeatures.empty')}</p>
            ) : (
              vm.items.map((feature) => (
                <label key={feature.id} className="access-feature-groups__item">
                  <input
                    type="checkbox"
                    checked={vm.selectedIds.includes(feature.id)}
                    onChange={() => vm.toggle(feature.id)}
                  />

                  <span>
                    <strong>{feature.fullName || feature.name}</strong>
                    <code className="access-code">{feature.name}</code>
                  </span>
                </label>
              ))
            )}
          </div>
        </>
      )}
    </fieldset>
  )
}

function GroupResult({ vm }) {
  const { t } = useTranslation()
  const result = vm.outcome

  if (!result) return null

  return (
    <div className="access-feature-group-outcome">
      <p role={result.complete || vm.isSaving ? 'status' : 'alert'}>
        {t('accessFeatureGroupForm.result', {
          id: result.groupId,
          confirmed: result.confirmedFeatureIds.length,
          total: result.featureIds.length,
        })}
      </p>

      {result.remainingFeatureIds.length > 0 &&
        (vm.isSaving ? (
          <p role="status">{t('accessFeatureGroupForm.assigning')}</p>
        ) : (
          <>
            <p className="access-message access-message--error">
              {t('accessFeatureGroupForm.partial')}
            </p>

            <ul>
              {result.features
                .filter((feature) =>
                  result.remainingFeatureIds.includes(feature.id),
                )
                .map((feature) => (
                  <li key={feature.id}>{feature.name}</li>
                ))}
            </ul>

            {vm.isOpen ? (
              vm.canAdd && (
                <button
                  type="button"
                  className="access-button"
                  disabled={!vm.canRetry}
                  onClick={vm.retryAssignments}
                >
                  {t('accessFeatureGroupForm.retry')}
                </button>
              )
            ) : (
              <button
                type="button"
                className="access-button"
                disabled={vm.isSaving}
                onClick={vm.resume}
              >
                {t('accessFeatureGroupForm.resume')}
              </button>
            )}
          </>
        ))}
    </div>
  )
}
