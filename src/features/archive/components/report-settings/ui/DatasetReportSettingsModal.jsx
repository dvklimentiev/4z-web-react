import { useId } from 'react'
import Modal from '../../../../../shared/ui/modal/Modal'
import DatasetReportParameterRow from './DatasetReportParameterRow'
import useDatasetReportSettings from './useDatasetReportSettings'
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

export default function DatasetReportSettingsModal({
  isOpen,
  dataset,
  proxy,
  settings = null,
  onClose,
  onSave,
}) {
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
      title="Настройка отчёта"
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
          <span>Название отчёта</span>

          <input
            id={reportTitleId}
            type="text"
            value={state.reportTitle}
            disabled={state.isSaving}
            aria-invalid={Boolean(state.fieldErrors.reportTitle)}
            aria-describedby={
              state.fieldErrors.reportTitle ? reportTitleErrorId : undefined
            }
            onChange={(event) =>
              presenter.changeReportTitle(event.target.value)
            }
          />

          <FieldError
            id={reportTitleErrorId}
            message={state.fieldErrors.reportTitle}
          />
        </label>

        <label className="dataset-report-settings__field" htmlFor={fileNameId}>
          <span>Имя PDF-файла</span>

          <input
            id={fileNameId}
            type="text"
            value={state.fileName}
            disabled={state.isSaving}
            aria-invalid={Boolean(state.fieldErrors.fileName)}
            aria-describedby={
              state.fieldErrors.fileName ? fileNameErrorId : undefined
            }
            onChange={(event) => presenter.changeFileName(event.target.value)}
          />

          <FieldError
            id={fileNameErrorId}
            message={state.fieldErrors.fileName}
          />
        </label>

        <div className="dataset-report-settings__period">
          <label
            className="dataset-report-settings__field"
            htmlFor={dateStartId}
          >
            <span>Начало периода</span>

            <input
              id={dateStartId}
              type="datetime-local"
              step="1"
              value={state.dateStart}
              disabled={state.isSaving}
              aria-invalid={Boolean(state.fieldErrors.dateStart)}
              aria-describedby={
                state.fieldErrors.dateStart ? dateStartErrorId : undefined
              }
              onChange={(event) =>
                presenter.changeDateStart(event.target.value)
              }
            />

            <FieldError
              id={dateStartErrorId}
              message={state.fieldErrors.dateStart}
            />
          </label>

          <label
            className="dataset-report-settings__field"
            htmlFor={dateFinishId}
          >
            <span>Окончание периода</span>

            <input
              id={dateFinishId}
              type="datetime-local"
              step="1"
              value={state.dateFinish}
              disabled={state.isSaving}
              aria-invalid={Boolean(state.fieldErrors.dateFinish)}
              aria-describedby={
                state.fieldErrors.dateFinish ? dateFinishErrorId : undefined
              }
              onChange={(event) =>
                presenter.changeDateFinish(event.target.value)
              }
            />

            <FieldError
              id={dateFinishErrorId}
              message={state.fieldErrors.dateFinish}
            />
          </label>
        </div>

        <fieldset
          className="dataset-report-settings__parameters"
          disabled={state.isSaving}
          aria-describedby={
            state.fieldErrors.parameters ? parametersErrorId : undefined
          }
        >
          <legend>Параметры отчёта</legend>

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
                В аналитике нет параметров, доступных для отчёта.
              </p>
            )}
          </div>

          <FieldError
            id={parametersErrorId}
            message={state.fieldErrors.parameters}
          />
        </fieldset>

        {state.error && (
          <p className="dataset-report-settings__error" role="alert">
            {state.error}
          </p>
        )}

        <div className="dataset-report-settings__actions">
          <button type="button" disabled={state.isSaving} onClick={handleClose}>
            Отмена
          </button>

          <button type="submit" disabled={state.isSaving}>
            {state.isSaving ? 'Сохранение…' : 'Сохранить настройки'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
