import { useMemo, useState } from 'react'
import { useTranslation } from '../../../../../shared/lib/localization'
import useMalfunctionList from './useMalfunctionList'
import MalfunctionDetailModal from '../../detail-modal/ui/MalfunctionDetailModal'
import MalfunctionListFilters from './MalfunctionListFilters'
import MalfunctionStateActions from '../../state-actions/ui/MalfunctionStateActions'
import './malfunctionList.css'

const STATE_KEYS = {
  DETECTED: 'malfunctions.states.detected',
  IN_PROGRESS: 'malfunctions.states.inProgress',
  RESOLVED: 'malfunctions.states.resolved',
  CLOSED: 'malfunctions.states.closed',
}

function normalizeMalfunctionId(value) {
  const id = Number(value)

  return Number.isInteger(id) && id > 0 ? id : null
}

export default function MalfunctionList({
  isActive,
  unitId,
  unitName,
  equipmentId,
  equipmentName,
  initialMalfunctionId = null,
  refreshKey = 0,
}) {
  const { intlLocale, t } = useTranslation()

  const [selectedMalfunctionId, setSelectedMalfunctionId] = useState(() =>
    normalizeMalfunctionId(initialMalfunctionId),
  )

  const [filters, setFilters] = useState({
    dateStart: null,
    dateFinish: null,
    level: null,
    state: null,
  })

  const [stateRefreshKey, setStateRefreshKey] = useState(0)

  const { items, isLoading, error, updatingId, updateError, updateState } =
    useMalfunctionList({
      isActive,
      unitId,
      equipmentId,
      filters,
      refreshKey: `${refreshKey}:${stateRefreshKey}`,
    })

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(intlLocale, {
        dateStyle: 'short',
        timeStyle: 'short',
      }),
    [intlLocale],
  )

  function formatDate(value) {
    if (!value) {
      return '—'
    }

    const date = value instanceof Date ? value : new Date(value)

    return Number.isNaN(date.getTime()) ? '—' : dateFormatter.format(date)
  }

  function formatValue(value) {
    return value === null || value === undefined || value === ''
      ? '—'
      : String(value)
  }

  function formatLevel(value) {
    const level = Number(value)

    return Number.isInteger(level) && level >= 0 && level <= 9 ? level + 1 : '—'
  }

  function getStateLabel(state) {
    const key = STATE_KEYS[state]

    return key ? t(key) : formatValue(state)
  }

  async function handleListStateChange(id, nextState) {
    const isUpdated = await updateState(id, nextState)

    if (isUpdated && filters.state && filters.state !== nextState) {
      setStateRefreshKey((current) => current + 1)
    }
  }

  function openDetail(id) {
    const malfunctionId = normalizeMalfunctionId(id)

    if (malfunctionId !== null) {
      setSelectedMalfunctionId(malfunctionId)
    }
  }

  function handleRowKeyDown(event, id) {
    if (event.key !== 'Enter' && event.key !== ' ') {
      return
    }

    event.preventDefault()
    openDetail(id)
  }

  if (!isActive) {
    return null
  }

  return (
    <>
      <MalfunctionListFilters onApply={setFilters} />

      {updateError && (
        <p
          className="malfunction-list__message malfunction-list__message--error"
          role="alert"
        >
          {updateError.message ||
            t(
              updateError.code === 'stateInvalid'
                ? 'malfunctions.errors.stateInvalid'
                : 'malfunctions.errors.stateUpdate',
            )}
        </p>
      )}

      {isLoading && (
        <p className="malfunction-list__message" role="status">
          {t('malfunctions.list.loading')}
        </p>
      )}

      {!isLoading && error && (
        <p
          className="malfunction-list__message malfunction-list__message--error"
          role="alert"
        >
          {error.message || t('malfunctions.errors.listLoad')}
        </p>
      )}

      {!isLoading && !error && items.length === 0 && (
        <p className="malfunction-list__message">
          {t('malfunctions.list.empty')}
        </p>
      )}

      {!isLoading && !error && items.length > 0 && (
        <div className="malfunction-list__table-wrap">
          <table className="malfunction-list__table">
            <thead>
              <tr>
                <th>{t('malfunctions.list.columns.id')}</th>
                <th>{t('malfunctions.list.columns.name')}</th>
                <th>{t('malfunctions.list.columns.level')}</th>
                <th>{t('malfunctions.list.columns.state')}</th>
                <th>{t('malfunctions.list.columns.date')}</th>
                <th>{t('malfunctions.list.columns.actions')}</th>
              </tr>
            </thead>

            <tbody>
              {items.map((item) => (
                <tr
                  key={item.key}
                  className="malfunction-list__row"
                  role="button"
                  tabIndex="0"
                  onClick={() => openDetail(item.id)}
                  onKeyDown={(event) => handleRowKeyDown(event, item.id)}
                >
                  <td>{formatValue(item.id)}</td>

                  <td>
                    <strong>
                      {item.name || t('malfunctions.list.unknownName')}
                    </strong>

                    {item.description && (
                      <small className="malfunction-list__description">
                        {item.description}
                      </small>
                    )}
                  </td>

                  <td>{formatLevel(item.level)}</td>

                  <td>
                    <span className="malfunction-list__state">
                      {getStateLabel(item.state)}
                    </span>
                  </td>

                  <td>{formatDate(item.date)}</td>

                  <td className="malfunction-list__actions-cell">
                    <MalfunctionStateActions
                      compact
                      currentState={item.state}
                      isUpdating={updatingId !== null}
                      onChange={(nextState) =>
                        handleListStateChange(item.id, nextState)
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <MalfunctionDetailModal
        isOpen={selectedMalfunctionId !== null}
        malfunctionId={selectedMalfunctionId}
        unitName={unitName}
        equipmentName={equipmentName}
        onStateChange={() => setStateRefreshKey((current) => current + 1)}
        onClose={() => setSelectedMalfunctionId(null)}
      />
    </>
  )
}
