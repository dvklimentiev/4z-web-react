import { useState } from 'react'
import addIcon from 'Legacy/assets/img/general/icon-plus2.png'
import DatasetParameterMenu from './DatasetParameterMenu.jsx'

function parseRowDate(value) {
  const date = new Date(value)

  return Number.isNaN(date.getTime()) ? null : date
}

function formatTime(value) {
  const date = parseRowDate(value)

  if (!date) return value || '—'

  return date.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
}

function formatFullDate(value) {
  const date = parseRowDate(value)

  if (!date) return value || ''

  return date.toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
}

export default function DatasetTable({
  rows,
  proxy,
  onInsertParameter,
  onReplaceParameter,
  onRemoveParameter,
}) {
  const [menu, setMenu] = useState(null)
  const ids = proxy?.ids || []
  const names = proxy?.names || []

  function openMenu(event, index) {
    event.stopPropagation()

    const rect = event.currentTarget.getBoundingClientRect()

    setMenu({
      index,
      x: rect.left,
      y: rect.bottom + 4,
    })
  }

  function handleMenuAction(action, index) {
    setMenu(null)

    if (action === 'replace') {
      onReplaceParameter(index)
    }

    if (action === 'remove') {
      onRemoveParameter(index)
    }
  }

  return (
    <div className="dataset-table">
      <div className="dataset-table__row dataset-table__header">
        <span className="dataset-table__header-cell">
          <span className="dataset-table__header-caption">Время</span>

          <button
            className="dataset-table__add-column"
            type="button"
            title="Добавить параметр"
            onClick={() => onInsertParameter(0)}
          >
            <img src={addIcon} alt="" />
          </button>
        </span>

        {ids.map((id, index) => (
          <span className="dataset-table__header-cell" key={`${id}-${index}`}>
            <button
              className="dataset-table__header-caption"
              type="button"
              title="Действия с параметром"
              onClick={(event) => openMenu(event, index)}
            >
              {names[index] || `Параметр ${id}`}
            </button>

            <button
              className="dataset-table__add-column"
              type="button"
              title="Добавить параметр"
              onClick={() => onInsertParameter(index + 1)}
            >
              <img src={addIcon} alt="" />
            </button>
          </span>
        ))}
      </div>

      {!ids.length && (
        <p className="dataset-table__empty">Параметры не добавлены</p>
      )}

      {!!ids.length && !rows.length && (
        <p className="dataset-table__empty">
          За выбранный период данные отсутствуют
        </p>
      )}

      {rows.map((row, rowIndex) => (
        <div
          className="dataset-table__row"
          key={`${row.time || 'row'}-${rowIndex}`}
        >
          <span title={formatFullDate(row.time)}>{formatTime(row.time)}</span>

          {ids.map((id, index) => (
            <span key={`${id}-${index}`}>{row[id] ?? '—'}</span>
          ))}
        </div>
      ))}

      {menu && (
        <DatasetParameterMenu
          menu={menu}
          onAction={handleMenuAction}
          onClose={() => setMenu(null)}
        />
      )}
    </div>
  )
}
