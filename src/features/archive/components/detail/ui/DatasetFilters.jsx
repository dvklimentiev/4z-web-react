export default function DatasetFilters({
  filter,
  isExporting,
  onStartChange,
  onFinishChange,
  onLevelChange,
  onApply,
  onPrevPage,
  onNextPage,
  onExport,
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

      <button
        className="dataset-filters__export"
        type="button"
        disabled={isExporting}
        aria-busy={isExporting}
        onClick={onExport}
      >
        {isExporting ? 'Формирование…' : 'Экспорт PDF'}
      </button>
    </div>
  )
}
