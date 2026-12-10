import Loader from '../../../../../shared/ui/loader/Loader'
import DatasetFilters from './DatasetFilters'
import DatasetViewer from './DatasetViewer'
import { useTranslation } from '../../../../../shared/lib/localization'

const VALUES_ERROR_KEYS = {
  valuesLoad: 'archive.errors.valuesLoad',
  settingsApply: 'archive.errors.settingsApply',
  parametersSave: 'archive.errors.parametersSave',
  invalidParameter: 'archive.errors.invalidParameter',
  parameterAlreadyAdded: 'archive.errors.parameterAlreadyAdded',
  parameterReplace: 'archive.errors.parameterReplace',
  parameterRemove: 'archive.errors.parameterRemove',
}

export default function DatasetDetailContent({
  state,
  presenter,
  onInsertParameter,
  onReplaceParameter,
  onRemoveParameter,
}) {
  const { t } = useTranslation()
  const filter = presenter.getFilterState()

  const valuesErrorText = state.valuesError
    ? state.valuesError.message ||
      t(
        VALUES_ERROR_KEYS[state.valuesError.code] ||
          VALUES_ERROR_KEYS.valuesLoad,
      )
    : ''

  return (
    <>
      <DatasetFilters
        filter={filter}
        hasReportSettings={Boolean(state.reportSettings)}
        isExporting={state.isExporting}
        exportProgress={state.exportProgress}
        exportStage={state.exportStage}
        canExportReport={Boolean(state.reportSettings)}
        onStartChange={(part, value) =>
          presenter.changeFilterStart(part, value)
        }
        onFinishChange={(part, value) =>
          presenter.changeFilterFinish(part, value)
        }
        onLevelChange={(value) => presenter.changeFilterLevel(value)}
        onApply={() => presenter.applyProxy()}
        onPrevPage={() => presenter.changePage(filter.page - 1)}
        onNextPage={() => presenter.changePage(filter.page + 1)}
        onConfigureReport={() => presenter.openReportSettings()}
        onExportReport={() => presenter.exportValues()}
      />

      {state.isValuesLoading && <Loader />}

      {valuesErrorText && <p role="alert">{valuesErrorText}</p>}

      {!state.isValuesLoading && !state.valuesError && (
        <DatasetViewer
          rows={state.values}
          proxy={state.proxy}
          tableWidth={state.tableWidth}
          isResizing={state.isViewerResizing}
          presenter={presenter}
          onInsertParameter={onInsertParameter}
          onReplaceParameter={onReplaceParameter}
          onRemoveParameter={onRemoveParameter}
        />
      )}
    </>
  )
}
