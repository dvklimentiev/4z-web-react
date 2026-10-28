import { useState } from 'react'
import addIcon from 'Legacy/assets/img/general/icon-plus2.png'
import DatasetParameterMenu from './DatasetParameterMenu.jsx'
import { useTranslation } from '../../../../../shared/lib/localization'

function parseRowDate(value) {
  const date = new Date(value)

  return Number.isNaN(date.getTime()) ? null : date
}

function formatTime(value, intlLocale) {
  const date = parseRowDate(value)

  if (!date) return value || '—'

  return date.toLocaleTimeString(intlLocale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
}

function formatFullDate(value, intlLocale) {
  const date = parseRowDate(value)

  if (!date) return value || ''

  return date.toLocaleString(intlLocale, {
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
  const { intlLocale, t } = useTranslation()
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
    <div
      className="dataset-table"
      style={{
        '--dataset-columns': `110px${ids.map(() => ' 160px').join('')}`,
      }}
    >
      <div className="dataset-table__row dataset-table__header">
        <span className="dataset-table__header-cell">
          <span className="dataset-table__header-caption">
            {t('archive.table.time')}
          </span>

          <button
            className="dataset-table__add-column"
            type="button"
            title={t('archive.table.addParameter')}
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
              title={t('archive.table.parameterActions')}
              onClick={(event) => openMenu(event, index)}
            >
              {names[index] || t('archive.parameters.defaultName', { id })}
            </button>

            <button
              className="dataset-table__add-column"
              type="button"
              title={t('archive.table.addParameter')}
              onClick={() => onInsertParameter(index + 1)}
            >
              <img src={addIcon} alt="" />
            </button>
          </span>
        ))}
      </div>

      {!ids.length && (
        <p className="dataset-table__empty">
          {t('archive.table.noParameters')}
        </p>
      )}

      {!!ids.length && !rows.length && (
        <p className="dataset-table__empty">{t('archive.table.noData')}</p>
      )}

      {rows.map((row, rowIndex) => (
        <div
          className="dataset-table__row"
          key={`${row.time || 'row'}-${rowIndex}`}
        >
          <span title={formatFullDate(row.time, intlLocale)}>
            {formatTime(row.time, intlLocale)}
          </span>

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
