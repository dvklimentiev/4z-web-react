import { useTranslation } from '../../../../../shared/lib/localization'
import DatasetPeriodPicker from './DatasetPeriodPicker'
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
  canExportReport = false,
  onExportReport,
}) {
  const { t, locale } = useTranslation()
  const { level, start, finish, dateMin, dateMax, page } = filter

  return (
    <div className="dataset-filters">
      <select
        value={level}
        onChange={(event) => onLevelChange(event.target.value)}
      >
        <option value={0}>{t('archive.report.levels.current')}</option>
        <option value={1}>{t('archive.report.levels.history')}</option>
        <option value={2}>{t('archive.report.levels.longHistory')}</option>
      </select>

      <div className="dataset-filters__period">
        <span>{t('archive.filters.period.label')}</span>

        <DatasetPeriodPicker
          startValue={start.date}
          startTimeValue={start.time}
          finishValue={finish.date}
          finishTimeValue={finish.time}
          minValue={dateMin}
          maxValue={dateMax}
          locale={locale}
          placeholder={t('archive.filters.period.placeholder')}
          onChange={(startDate, startTime, finishDate, finishTime) => {
            onStartChange('date', startDate)
            onStartChange('time', startTime)
            onFinishChange('date', finishDate)
            onFinishChange('time', finishTime)
          }}
        />
        <span>{t('archive.filters.period.from')}</span>

        <DatasetTimePicker
          value={start.time}
          locale={locale}
          timeCaption={t('archive.filters.period.from')}
          ariaLabel={t('archive.filters.period.from')}
          onChange={(value) => onStartChange('time', value)}
        />

        <span>{t('archive.filters.period.to')}</span>

        <DatasetTimePicker
          value={finish.time}
          locale={locale}
          timeCaption={t('archive.filters.period.to')}
          ariaLabel={t('archive.filters.period.to')}
          onChange={(value) => onFinishChange('time', value)}
        />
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
