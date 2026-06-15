const MAX_PERIOD = 6 * 60 * 60 * 1000

const LEVEL_PERIODS = {
  0: 31 * 24 * 60 * 60 * 1000,
  1: 365 * 24 * 60 * 60 * 1000,
  2: 3 * 365 * 24 * 60 * 60 * 1000,
}

function parseValue(value) {
  if (!value) return { date: '', time: '' }

  const normalized = String(value).replace(' ', 'T')

  return {
    date: normalized.slice(0, 10),
    time: normalized.slice(11, 19),
  }
}

function parseDate(value) {
  if (!value) return null

  const date = new Date(String(value).replace(' ', 'T'))

  return Number.isNaN(date.getTime()) ? null : date
}

function formatValue(date) {
  const pad = (value) => String(value).padStart(2, '0')

  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-` +
    `${pad(date.getDate())}T${pad(date.getHours())}:` +
    `${pad(date.getMinutes())}:${pad(date.getSeconds())}`
  )
}

function combineValue(value, part, nextValue) {
  const current = parseValue(value)
  const date = part === 'date' ? nextValue : current.date
  const time = part === 'time' ? nextValue : current.time

  if (!date) return ''

  return `${date}T${time || '00:00:00'}`
}

function clampDate(date, min, max) {
  if (date < min) return new Date(min)
  if (date > max) return new Date(max)

  return date
}

export default function DatasetFilters({
  proxy,
  onChange,
  onApply,
  onPrevPage,
  onNextPage,
  onExport,
}) {
  const level = Number(proxy.level ?? 1)
  const start = parseValue(proxy.dateStart)
  const finish = parseValue(proxy.dateFinish)

  const now = new Date()
  const minimumDate = new Date(now.getTime() - LEVEL_PERIODS[level])

  const minInputDate = formatValue(minimumDate).slice(0, 10)
  const maxInputDate = formatValue(now).slice(0, 10)

  function updateRange(nextStart, nextFinish) {
    onChange('dateStart', formatValue(nextStart))
    onChange('dateFinish', formatValue(nextFinish))
  }

  function handleStartChange(part, value) {
    const combined = combineValue(proxy.dateStart, part, value)
    let nextStart = parseDate(combined)
    let nextFinish = parseDate(proxy.dateFinish) || now

    if (!nextStart) return

    nextStart = clampDate(nextStart, minimumDate, now)
    nextFinish = clampDate(nextFinish, minimumDate, now)

    if (
      nextStart >= nextFinish ||
      nextFinish.getTime() - nextStart.getTime() > MAX_PERIOD
    ) {
      nextFinish = new Date(
        Math.min(nextStart.getTime() + MAX_PERIOD, now.getTime()),
      )

      if (nextFinish <= nextStart) {
        nextStart = new Date(nextFinish.getTime() - MAX_PERIOD)
      }
    }

    updateRange(nextStart, nextFinish)
  }

  function handleFinishChange(part, value) {
    const combined = combineValue(proxy.dateFinish, part, value)
    let nextFinish = parseDate(combined)
    let nextStart =
      parseDate(proxy.dateStart) || new Date(now.getTime() - MAX_PERIOD)

    if (!nextFinish) return

    nextStart = clampDate(nextStart, minimumDate, now)
    nextFinish = clampDate(nextFinish, minimumDate, now)

    if (
      nextFinish <= nextStart ||
      nextFinish.getTime() - nextStart.getTime() > MAX_PERIOD
    ) {
      nextStart = new Date(
        Math.max(nextFinish.getTime() - MAX_PERIOD, minimumDate.getTime()),
      )
    }

    updateRange(nextStart, nextFinish)
  }

  function handleLevelChange(event) {
    const nextLevel = Number(event.target.value)
    const nextNow = new Date()
    const nextMinimum = new Date(nextNow.getTime() - LEVEL_PERIODS[nextLevel])

    let nextStart = parseDate(proxy.dateStart)
    let nextFinish = parseDate(proxy.dateFinish)

    onChange('level', nextLevel)

    if (
      !nextStart ||
      !nextFinish ||
      nextStart < nextMinimum ||
      nextFinish > nextNow ||
      nextStart >= nextFinish ||
      nextFinish.getTime() - nextStart.getTime() > MAX_PERIOD
    ) {
      nextFinish = nextNow
      nextStart = new Date(nextNow.getTime() - MAX_PERIOD)

      updateRange(nextStart, nextFinish)
    }
  }

  return (
    <div className="dataset-filters">
      <select value={level} onChange={handleLevelChange}>
        <option value={0}>Текущие</option>
        <option value={1}>История</option>
        <option value={2}>Долгая история</option>
      </select>

      <div className="dataset-filters__period">
        <span>От:</span>

        <input
          type="date"
          min={minInputDate}
          max={maxInputDate}
          value={start.date}
          onChange={(event) => handleStartChange('date', event.target.value)}
        />

        <input
          type="time"
          step="1"
          value={start.time}
          onChange={(event) => handleStartChange('time', event.target.value)}
        />
      </div>

      <div className="dataset-filters__period">
        <span>До:</span>

        <input
          type="date"
          min={minInputDate}
          max={maxInputDate}
          value={finish.date}
          onChange={(event) => handleFinishChange('date', event.target.value)}
        />

        <input
          type="time"
          step="1"
          value={finish.time}
          onChange={(event) => handleFinishChange('time', event.target.value)}
        />
      </div>

      <button type="button" onClick={onApply}>
        Обновить
      </button>

      <button
        type="button"
        disabled={(proxy.page ?? 0) === 0}
        onClick={onPrevPage}
      >
        Назад
      </button>

      <span className="dataset-filters__page">
        <small>Страница</small>
        <strong>{(proxy.page ?? 0) + 1}</strong>
      </span>

      <button type="button" onClick={onNextPage}>
        Далее
      </button>

      <button
        className="dataset-filters__export"
        type="button"
        onClick={onExport}
      >
        Экспорт
      </button>
    </div>
  )
}
