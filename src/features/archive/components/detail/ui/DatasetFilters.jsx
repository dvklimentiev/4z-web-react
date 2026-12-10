import { useTranslation } from '../../../../../shared/lib/localization'
import DatasetDatePicker from './DatasetDatePicker'
import DatasetTimePicker from './DatasetTimePicker'

export default function DatasetFilters({
  filter,
  hasReportSettings = false,
  onStartChange,
  onFinishChange,
  onLevelChange,
  onApply,
  onPrevPage,
  onNextPage,
  onConfigureReport,
  isExporting = false,
  exportProgress = 0,
  exportStage = null,
  canExportReport = false,
  onExportReport,
}) {
  const { t, locale } = useTranslation()
  const { level, start, finish, dateMin, dateMax, page } = filter

  const showExportProgress = isExporting || exportStage === 'ready'

  const progressLabel = showExportProgress
    ? t(`archive.filters.report.progress.${exportStage}`, {
        percent: exportProgress,
      })
    : ''

  return (
    <div className="dataset-filters">
      <label className="dataset-filters__source">
        <span>{t('archive.filters.sourceLabel')}</span>
        <select
          value={level}
          onChange={(event) => onLevelChange(event.target.value)}
        >
          <option value={0}>{t('archive.report.levels.current')}</option>
          <option value={1}>{t('archive.report.levels.history')}</option>
          <option value={2}>{t('archive.report.levels.longHistory')}</option>
        </select>
      </label>

      <div className="dataset-filters__period">
        <div className="dataset-filters__boundary">
          <label htmlFor="dataset-date-start">
            {t('archive.filters.period.from')}
          </label>

          <div className="dataset-filters__datetime">
            <DatasetDatePicker
              id="dataset-date-start"
              value={start.date}
              minValue={dateMin}
              maxValue={finish.date || dateMax}
              locale={locale}
              onChange={(value) => {
                onStartChange('date', value)
                onStartChange('time', start.time || '00:00:00')
              }}
            />

            <DatasetTimePicker
              value={start.time}
              locale={locale}
              timeCaption={t('archive.filters.period.from')}
              ariaLabel={t('archive.filters.period.from')}
              onChange={(value) => onStartChange('time', value)}
            />
          </div>
        </div>

        <div className="dataset-filters__boundary">
          <label htmlFor="dataset-date-finish">
            {t('archive.filters.period.to')}
          </label>

          <div className="dataset-filters__datetime">
            <DatasetDatePicker
              id="dataset-date-finish"
              value={finish.date}
              minValue={start.date || dateMin}
              maxValue={dateMax}
              locale={locale}
              onChange={(value) => {
                onFinishChange('date', value)
                onFinishChange('time', finish.time || '23:59:59')
              }}
            />

            <DatasetTimePicker
              value={finish.time}
              locale={locale}
              timeCaption={t('archive.filters.period.to')}
              ariaLabel={t('archive.filters.period.to')}
              onChange={(value) => onFinishChange('time', value)}
            />
          </div>
        </div>
      </div>

      <button type="button" onClick={onApply}>
        {t('archive.filters.actions.refresh')}
      </button>

      <button type="button" disabled={page === 0} onClick={onPrevPage}>
        {t('archive.filters.actions.previous')}
      </button>

      <span className="dataset-filters__page">
        <small>{t('archive.filters.page')}</small>
        <strong>{page + 1}</strong>
      </span>

      <button type="button" onClick={onNextPage}>
        {t('archive.filters.actions.next')}
      </button>

      <div className="dataset-filters__report-actions">
        {showExportProgress && (
          <div className="dataset-export-progress">
            <span
              className="dataset-export-progress__label"
              role="status"
              title={progressLabel}
            >
              {progressLabel}
            </span>

            <progress
              className="dataset-export-progress__bar"
              max={100}
              value={exportProgress}
              aria-label={progressLabel}
            />
          </div>
        )}
        <button
          type="button"
          disabled={isExporting}
          title={
            hasReportSettings
              ? t('archive.filters.report.openSavedSettingsTitle')
              : t('archive.filters.report.configureNewTitle')
          }
          onClick={onConfigureReport}
        >
          {hasReportSettings
            ? t('archive.filters.report.editSettings')
            : t('archive.filters.report.configure')}
        </button>

        <button
          className="dataset-filters__export"
          type="button"
          disabled={!canExportReport || isExporting}
          aria-busy={isExporting}
          title={
            canExportReport
              ? t('archive.filters.report.exportTitle')
              : t('archive.filters.report.configureFirstTitle')
          }
          onClick={onExportReport}
        >
          {isExporting
            ? t('archive.filters.report.exporting')
            : t('archive.filters.report.export')}
        </button>
      </div>
    </div>
  )
}
