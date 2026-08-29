import Loader from '../../../../../shared/ui/loader/Loader'
import DatasetFilters from './DatasetFilters'
import DatasetViewer from './DatasetViewer'

export default function DatasetDetailContent({
  state,
  presenter,
  onInsertParameter,
  onReplaceParameter,
  onRemoveParameter,
}) {
  const filter = presenter.getFilterState()

  return (
    <>
      <DatasetFilters
        filter={filter}
        hasReportSettings={Boolean(state.reportSettings)}
        isExporting={state.isExporting}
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

      {state.valuesError && <p>{state.valuesError}</p>}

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
