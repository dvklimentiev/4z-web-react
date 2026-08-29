import { useRef } from 'react'
import exportErrorIcon from '../../../../../assets/global/status-error.svg'
import Modal from '../../../../../shared/ui/modal/Modal'
import DatasetReportSettingsModal from '../../report-settings/ui/DatasetReportSettingsModal'
import DatasetDetailContent from './DatasetDetailContent'
import DatasetInfoPanel from './DatasetInfoPanel'
import DatasetTopBar from './DatasetTopBar'
import useDatasetDetail from './useDatasetDetail'
import useDatasetInfoResize from './useDatasetInfoResize'
import useDatasetParameterPicker from './useDatasetParameterPicker'
import { useTranslation } from '../../../../../shared/lib/localization'

const EXPORT_ERROR_KEYS = {
  settingsRequired: 'archive.report.errors.settingsRequired',
  invalidSettings: 'archive.report.errors.invalidSettings',
  invalidData: 'archive.report.errors.invalidData',
  build: 'archive.report.errors.build',
}

export default function DatasetDetail({
  dataset,
  archiveManager,
  unitId,
  error = '',
  onBack,
  onEdit,
  onUpdate,
  onDatasetChange,
}) {
  const { t } = useTranslation()
  const detailRef = useRef(null)

  const { state, presenter } = useDatasetDetail({
    dataset,
    archiveManager,
    onDatasetChange,
  })

  const exportErrorText = state.exportError
    ? state.exportError.message ||
      t(EXPORT_ERROR_KEYS[state.exportError.code] || EXPORT_ERROR_KEYS.build)
    : ''

  useDatasetInfoResize({
    detailRef,
    presenter,
    isResizing: state.isInfoResizing,
  })

  const { openInsert, openReplace } = useDatasetParameterPicker({
    unitId,
    presenter,
  })

  return (
    <>
      <article
        ref={detailRef}
        className={`archive-detail ${
          state.isInfoOpen ? '' : 'archive-detail--info-hidden'
        } ${state.isInfoResizing ? 'archive-detail--resizing' : ''}`}
        style={{
          '--archive-info-width': `${state.infoWidth}px`,
        }}
      >
        <section className="archive-detail__main">
          <DatasetTopBar
            dataset={state.dataset}
            onBack={onBack}
            onToggleInfo={() => presenter.toggleInfo()}
            onEdit={onEdit}
          />

          {error && (
            <p className="archive-detail__error" role="alert">
              {error}
            </p>
          )}

          <DatasetDetailContent
            state={state}
            presenter={presenter}
            onInsertParameter={openInsert}
            onReplaceParameter={openReplace}
            onRemoveParameter={(index) => presenter.removeParameter(index)}
          />
        </section>

        <DatasetInfoPanel
          dataset={state.dataset}
          onUpdate={onUpdate}
          onResizeStart={(event) => {
            event.preventDefault()
            presenter.startInfoResizing()
          }}
        />
      </article>

      {state.isReportSettingsOpen && (
        <DatasetReportSettingsModal
          isOpen
          dataset={state.dataset}
          proxy={state.proxy}
          settings={state.reportSettings}
          onClose={() => presenter.closeReportSettings()}
          onSave={(settings) => presenter.saveReportSettings(settings)}
        />
      )}

      <Modal
        isOpen={Boolean(state.exportError)}
        title={t('archive.report.errorTitle')}
        onClose={() => presenter.clearExportError()}
      >
        <div className="archive-export-notice">
          <img
            className="archive-export-notice__icon"
            src={exportErrorIcon}
            alt=""
          />

          <p>{exportErrorText}</p>
        </div>
      </Modal>
    </>
  )
}
