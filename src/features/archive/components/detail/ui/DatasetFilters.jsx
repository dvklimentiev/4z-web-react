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
  const { level, start, finish, dateMin, dateMax, page } = filter

  return (
    <div className="dataset-filters">
      <select
        value={level}
        onChange={(event) => onLevelChange(event.target.value)}
      >
        <option value={0}>Текущие</option>
        <option value={1}>История</option>
        <option value={2}>Долгая история</option>
      </select>

      <div className="dataset-filters__period">
        <span>От:</span>

        <input
          type="date"
          min={dateMin}
          max={dateMax}
          value={start.date}
          onChange={(event) => onStartChange('date', event.target.value)}
        />

        <input
          type="time"
          step="1"
          value={start.time}
          onChange={(event) => onStartChange('time', event.target.value)}
        />
      </div>

      <div className="dataset-filters__period">
        <span>До:</span>

        <input
          type="date"
          min={dateMin}
          max={dateMax}
          value={finish.date}
          onChange={(event) => onFinishChange('date', event.target.value)}
        />

        <input
          type="time"
          step="1"
          value={finish.time}
          onChange={(event) => onFinishChange('time', event.target.value)}
        />
      </div>

      <button type="button" onClick={onApply}>
        Обновить
      </button>

      <button type="button" disabled={page === 0} onClick={onPrevPage}>
        Назад
      </button>

      <span className="dataset-filters__page">
        <small>Страница</small>
        <strong>{page + 1}</strong>
      </span>

      <button type="button" onClick={onNextPage}>
        Далее
      </button>

      <div className="dataset-filters__report-actions">
        <button
          type="button"
          disabled={isExporting}
          title={
            hasReportSettings
              ? 'Открыть сохранённые настройки отчёта'
              : 'Настроить новый отчёт'
          }
          onClick={onConfigureReport}
        >
          {hasReportSettings ? 'Изменить настройки отчёта' : 'Настроить отчёт'}
        </button>

        <button
          className="dataset-filters__export"
          type="button"
          disabled={!canExportReport || isExporting}
          aria-busy={isExporting}
          title={
            canExportReport
              ? 'Сформировать и скачать PDF'
              : 'Сначала настройте отчёт'
          }
          onClick={onExportReport}
        >
          {isExporting ? 'Формирование…' : 'Экспорт PDF'}
        </button>
      </div>
    </div>
  )
}
