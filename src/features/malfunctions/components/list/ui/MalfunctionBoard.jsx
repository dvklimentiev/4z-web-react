import { useState } from 'react'
import { useTranslation } from '../../../../../shared/lib/localization'
import { MALFUNCTION_STATES } from '../../../model/data/MalfunctionState'
import './malfunctionBoard.css'

const DRAG_TYPE = 'application/x-malfunction-id'
const UNKNOWN_STATE = 'UNKNOWN'

export default function MalfunctionBoard({
  items,
  updatingId,
  formatDate,
  formatLevel,
  getStateLabel,
  onOpen,
  onStateChange,
}) {
  const { t } = useTranslation()
  const [draggedId, setDraggedId] = useState(null)
  const [dropTarget, setDropTarget] = useState(null)

  const isUpdating = updatingId !== null
  const columns = [...MALFUNCTION_STATES]

  if (items.some((item) => !MALFUNCTION_STATES.includes(item.state))) {
    columns.push(UNKNOWN_STATE)
  }

  function clearDrag() {
    setDraggedId(null)
    setDropTarget(null)
  }

  function handleDrop(event, nextState) {
    event.preventDefault()

    const id = event.dataTransfer.getData(DRAG_TYPE)
    const item = items.find((candidate) => String(candidate.id) === id)

    const canMove =
      !isUpdating &&
      draggedId !== null &&
      id === draggedId &&
      MALFUNCTION_STATES.includes(nextState) &&
      item &&
      item.state !== nextState

    clearDrag()

    if (canMove) {
      void onStateChange(item.id, nextState)
    }
  }

  return (
    <section className="malfunction-board" aria-busy={isUpdating}>
      <p className="malfunction-board__hint">{t('malfunctions.board.hint')}</p>

      {isUpdating && (
        <p className="malfunction-board__hint" role="status">
          {t('malfunctions.board.saving')}
        </p>
      )}

      <div className="malfunction-board__scroll">
        <div
          className="malfunction-board__columns"
          style={{ '--column-count': columns.length }}
        >
          {columns.map((state) => {
            const isKnownState = MALFUNCTION_STATES.includes(state)

            const columnItems = items.filter((item) =>
              isKnownState
                ? item.state === state
                : !MALFUNCTION_STATES.includes(item.state),
            )

            return (
              <section
                key={state}
                className={[
                  'malfunction-board__column',
                  `malfunction-board__column--${state}`,
                  dropTarget === state
                    ? 'malfunction-board__column--target'
                    : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onDragOver={(event) => {
                  if (isUpdating || draggedId === null || !isKnownState) {
                    return
                  }

                  event.preventDefault()
                  event.dataTransfer.dropEffect = 'move'
                  setDropTarget(state)
                }}
                onDragLeave={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setDropTarget(null)
                  }
                }}
                onDrop={(event) => handleDrop(event, state)}
              >
                <h3 className="malfunction-board__heading">
                  {isKnownState
                    ? getStateLabel(state)
                    : t('malfunctions.board.unknownState')}
                  <span>{columnItems.length}</span>
                </h3>

                <div className="malfunction-board__cards">
                  {columnItems.map((item) => {
                    const id = Number(item.id)
                    const hasValidId = Number.isInteger(id) && id > 0
                    const disabled = isUpdating || !hasValidId
                    const name = item.name || t('malfunctions.list.unknownName')

                    return (
                      <article
                        key={item.key}
                        className={[
                          'malfunction-board__card',
                          draggedId === String(item.id)
                            ? 'malfunction-board__card--dragging'
                            : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      >
                        <div className="malfunction-board__card-header">
                          <button
                            type="button"
                            className="malfunction-board__name"
                            disabled={disabled}
                            aria-label={t('malfunctions.board.open', { name })}
                            onClick={() => onOpen(item.id)}
                          >
                            {name}
                          </button>

                          <span
                            className="malfunction-board__handle"
                            draggable={!disabled}
                            aria-hidden="true"
                            title={t('malfunctions.board.hint')}
                            onDragStart={(event) => {
                              if (disabled) {
                                event.preventDefault()
                                return
                              }

                              event.dataTransfer.setData(
                                DRAG_TYPE,
                                String(item.id),
                              )
                              event.dataTransfer.effectAllowed = 'move'
                              setDraggedId(String(item.id))
                            }}
                            onDragEnd={clearDrag}
                          >
                            ⠿
                          </span>
                        </div>

                        <p className="malfunction-board__description">
                          {item.description || '—'}
                        </p>

                        <dl className="malfunction-board__meta">
                          <div>
                            <dt>{t('malfunctions.list.columns.date')}</dt>
                            <dd>{formatDate(item.date)}</dd>
                          </div>

                          <div>
                            <dt>{t('malfunctions.detail.fields.level')}</dt>
                            <dd>{formatLevel(item.level)}</dd>
                          </div>
                        </dl>

                        <label className="malfunction-board__status">
                          <span>{t('malfunctions.list.columns.state')}</span>

                          <select
                            value={
                              MALFUNCTION_STATES.includes(item.state)
                                ? item.state
                                : ''
                            }
                            disabled={disabled}
                            onChange={(event) => {
                              void onStateChange(item.id, event.target.value)
                            }}
                          >
                            {!MALFUNCTION_STATES.includes(item.state) && (
                              <option value="" disabled>
                                {t('malfunctions.board.unknownState')}
                              </option>
                            )}

                            {MALFUNCTION_STATES.map((value) => (
                              <option key={value} value={value}>
                                {getStateLabel(value)}
                              </option>
                            ))}
                          </select>
                        </label>
                      </article>
                    )
                  })}

                  {columnItems.length === 0 && (
                    <p className="malfunction-board__empty">
                      {t('malfunctions.board.emptyColumn')}
                    </p>
                  )}
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </section>
  )
}
