import { useId } from 'react'
import Modal from '../../../../../shared/ui/modal/Modal'
import DatasetReportParameterRow from './DatasetReportParameterRow'
import useDatasetReportSettings from './useDatasetReportSettings'
import { useTranslation } from '../../../../../shared/lib/localization'
import './datasetReportSettings.css'

function FieldError({ id, message }) {
  if (!message) {
    return null
  }

  return (
    <small id={id} className="dataset-report-settings__field-error">
      {message}
    </small>
  )
}

function getValidationErrorText(t, error) {
  if (!error) {
    return ''
  }

  if (typeof error === 'string') {
    return error
  }

  if (typeof error.code !== 'string' || !error.code) {
    return ''
  }

  return t(`archive.reportSettings.validation.${error.code}`, error.parameters)
}

const ERROR_KEYS = {
  invalidState: 'archive.reportSettings.errors.invalidState',
  save: 'archive.reportSettings.errors.save',
}

export default function DatasetReportSettingsModal({
  isOpen,
  dataset,
  proxy,
  settings = null,
  onClose,
  onSave,
}) {
  const { t } = useTranslation()
  const reportTitleId = useId()
  const reportTitleErrorId = useId()

  const fileNameId = useId()
  const fileNameErrorId = useId()

  const dateStartId = useId()
  const dateStartErrorId = useId()

  const dateFinishId = useId()
  const dateFinishErrorId = useId()

  const parametersErrorId = useId()

  const { state, presenter } = useDatasetReportSettings({
    dataset,
    proxy,
    settings,
    onSave,
  })

  const reportTitleError = getValidationErrorText(
    t,
    state.fieldErrors.reportTitle,
  )

  const fileNameError = getValidationErrorText(t, state.fieldErrors.fileName)

  const dateStartError = getValidationErrorText(t, state.fieldErrors.dateStart)

  const dateFinishError = getValidationErrorText(
    t,
    state.fieldErrors.dateFinish,
  )

  const parametersError = getValidationErrorText(
    t,
    state.fieldErrors.parameters,
  )

  const errorText = state.error
    ? state.error.message || t(ERROR_KEYS[state.error.code] || ERROR_KEYS.save)
    : ''

  function handleClose() {
    if (!state.isSaving) {
      onClose?.()
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    presenter.submit()
  }

  return (
    <Modal
      isOpen={isOpen}
      title={t('archive.reportSettings.title')}
      size="lg"
      showDefaultAction={false}
      onClose={handleClose}
    >
      <form
        className="dataset-report-settings"
        aria-busy={state.isSaving}
        onSubmit={handleSubmit}
      >
        <label
          className="dataset-report-settings__field"
          htmlFor={reportTitleId}
        >
          <span>{t('archive.reportSettings.fields.reportTitle')}</span>

          <input
            id={reportTitleId}
            type="text"
            value={state.reportTitle}
            disabled={state.isSaving}
            aria-invalid={Boolean(reportTitleError)}
            aria-describedby={reportTitleError ? reportTitleErrorId : undefined}
            onChange={(event) =>
              presenter.changeReportTitle(event.target.value)
            }
          />

          <FieldError id={reportTitleErrorId} message={reportTitleError} />
        </label>

        <label className="dataset-report-settings__field" htmlFor={fileNameId}>
          <span>{t('archive.reportSettings.fields.fileName')}</span>

          <input
            id={fileNameId}
            type="text"
            value={state.fileName}
            disabled={state.isSaving}
            aria-invalid={Boolean(fileNameError)}
            aria-describedby={fileNameError ? fileNameErrorId : undefined}
            onChange={(event) => presenter.changeFileName(event.target.value)}
          />

          <FieldError id={fileNameErrorId} message={fileNameError} />
        </label>

        <div className="dataset-report-settings__period">
          <label
            className="dataset-report-settings__field"
            htmlFor={dateStartId}
          >
            <span>{t('archive.reportSettings.fields.dateStart')}</span>

            <input
              id={dateStartId}
              type="datetime-local"
              step="1"
              value={state.dateStart}
              disabled={state.isSaving}
              aria-invalid={Boolean(dateStartError)}
              aria-describedby={dateStartError ? dateStartErrorId : undefined}
              onChange={(event) =>
                presenter.changeDateStart(event.target.value)
              }
            />

            <FieldError id={dateStartErrorId} message={dateStartError} />
          </label>

          <label
            className="dataset-report-settings__field"
            htmlFor={dateFinishId}
          >
            <span>{t('archive.reportSettings.fields.dateFinish')}</span>

            <input
              id={dateFinishId}
              type="datetime-local"
              step="1"
              value={state.dateFinish}
              disabled={state.isSaving}
              aria-invalid={Boolean(dateFinishError)}
              aria-describedby={dateFinishError ? dateFinishErrorId : undefined}
              onChange={(event) =>
                presenter.changeDateFinish(event.target.value)
              }
            />

            <FieldError id={dateFinishErrorId} message={dateFinishError} />
          </label>
        </div>

        <fieldset
          className="dataset-report-settings__parameters"
          disabled={state.isSaving}
          aria-describedby={parametersError ? parametersErrorId : undefined}
        >
          <legend>{t('archive.reportSettings.parameters')}</legend>

          <div className="dataset-report-settings__parameter-list">
            {state.parameters.map((parameter, index) => (
              <DatasetReportParameterRow
                key={`${parameter.id}-${index}`}
                parameter={parameter}
                disabled={state.isSaving}
                onIncludedChange={(parameterId, isIncluded) =>
                  presenter.changeParameterIncluded(parameterId, isIncluded)
                }
                onDisplayNameChange={(parameterId, name) =>
                  presenter.changeParameterDisplayName(parameterId, name)
                }
              />
            ))}

            {!state.parameters.length && (
              <p className="dataset-report-settings__empty">
                {t('archive.reportSettings.noParameters')}
              </p>
            )}
          </div>

          <FieldError id={parametersErrorId} message={parametersError} />
        </fieldset>

        {errorText && (
          <p className="dataset-report-settings__error" role="alert">
            {errorText}
          </p>
        )}

        <div className="dataset-report-settings__actions">
          <button type="button" disabled={state.isSaving} onClick={handleClose}>
            {t('common.actions.cancel')}
          </button>

          <button type="submit" disabled={state.isSaving}>
            {state.isSaving
              ? t('common.status.saving')
              : t('archive.reportSettings.save')}
          </button>
        </div>
      </form>
    </Modal>
  )
}
