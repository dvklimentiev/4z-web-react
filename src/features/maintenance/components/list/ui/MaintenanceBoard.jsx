import { useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from '../../../../../shared/lib/localization'
import MaintenanceStatus from '../../../model/data/MaintenanceStatus'

const statuses = Object.values(MaintenanceStatus)
const DRAG_TYPE = 'application/x-maintenance-id'

export default function MaintenanceBoard({
  items,
  onOpen,
  formatDate,
  onChangeStatus,
  isUpdating,
  updatingId,
}) {
  const { t } = useTranslation()
  const [draggedId, setDraggedId] = useState(null)
  const [dropTarget, setDropTarget] = useState(null)

  const boardRef = useRef(null)
  const positionsRef = useRef(new Map())

  const layoutKey = JSON.stringify(items.map((item) => [item.id, item.status]))

  useLayoutEffect(() => {
    const board = boardRef.current

    if (!board) return

    const boardRect = board.getBoundingClientRect()
    const previousPositions = positionsRef.current
    const nextPositions = new Map()
    const movements = []

    const cards = board.querySelectorAll('[data-maintenance-id]')

    for (const card of cards) {
      const id = card.dataset.maintenanceId
      const rect = card.getBoundingClientRect()

      const position = {
        x: rect.left - boardRect.left + board.scrollLeft,
        y: rect.top - boardRect.top + board.scrollTop,
      }

      nextPositions.set(id, position)

      const previous = previousPositions.get(id)

      if (!previous) continue

      const x = previous.x - position.x
      const y = previous.y - position.y

      if (Math.abs(x) > 1 || Math.abs(y) > 1) {
        movements.push({ card, x, y })
      }
    }

    positionsRef.current = nextPositions

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const animations = movements.map(({ card, x, y }) =>
      card.animate(
        [
          { transform: `translate(${x}px, ${y}px)` },
          { transform: 'translate(0, 0)' },
        ],
        {
          duration: 260,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        },
      ),
    )

    return () => {
      animations.forEach((animation) => animation.cancel())
    }
  }, [layoutKey])

  function clearDrag() {
    setDraggedId(null)
    setDropTarget(null)
  }

  function startDrag(event, item) {
    if (isUpdating) {
      event.preventDefault()
      return
    }

    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData(DRAG_TYPE, String(item.id))
    setDraggedId(Number(item.id))
  }

  function allowDrop(event, status) {
    if (isUpdating || draggedId === null) return

    const item = items.find((row) => Number(row.id) === draggedId)

    if (!item || (item.status ?? MaintenanceStatus.UPCOMING) === status) {
      return
    }

    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
    setDropTarget(status)
  }

  function drop(event, status) {
    event.preventDefault()

    const transferId = event.dataTransfer.getData(DRAG_TYPE)

    const item = items.find((row) => String(row.id) === transferId)

    const canMove =
      !isUpdating &&
      draggedId !== null &&
      String(draggedId) === transferId &&
      statuses.includes(status) &&
      item &&
      (item.status ?? MaintenanceStatus.UPCOMING) !== status

    clearDrag()

    if (canMove) {
      void onChangeStatus(item.id, status)
    }
  }

  return (
    <>
      <p className="maintenance-list__scope">{t('maintenance.dragHint')}</p>

      <div ref={boardRef} className="maintenance-board" aria-busy={isUpdating}>
        {statuses.map((status) => {
          const columnItems = items.filter(
            (item) => (item.status ?? MaintenanceStatus.UPCOMING) === status,
          )

          return (
            <section
              className={[
                'maintenance-board__column',
                `maintenance-board__column--${status}`,
                dropTarget === status
                  ? 'maintenance-board__column--target'
                  : '',
              ]
                .filter(Boolean)
                .join(' ')}
              key={status}
              onDragOver={(event) => allowDrop(event, status)}
              onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setDropTarget(null)
                }
              }}
              onDrop={(event) => drop(event, status)}
            >
              <header className="maintenance-board__header">
                <h3>{t(`maintenance.statuses.${status}`)}</h3>
                <span>{columnItems.length}</span>
              </header>

              <div className="maintenance-board__items">
                {columnItems.length === 0 ? (
                  <p className="maintenance-board__empty">
                    {t('maintenance.emptyColumn')}
                  </p>
                ) : (
                  columnItems.map((item) => (
                    <article
                      className="maintenance-list__card"
                      data-maintenance-id={item.id}
                      key={item.id}
                      data-saving={Number(item.id) === updatingId}
                    >
                      <div className="maintenance-board__card-header">
                        <h4 className="maintenance-list__name">
                          <button
                            type="button"
                            className="maintenance-work-link"
                            disabled={isUpdating}
                            onClick={() => onOpen(item.id)}
                          >
                            {item.name || t('maintenance.unknownName')}
                          </button>
                        </h4>

                        <span
                          className="maintenance-board__handle"
                          draggable={!isUpdating}
                          aria-hidden="true"
                          title={t('maintenance.dragHint')}
                          onDragStart={(event) => startDrag(event, item)}
                          onDragEnd={clearDrag}
                        >
                          ⠿
                        </span>
                      </div>

                      <p className="maintenance-list__description">
                        {item.description || '—'}
                      </p>

                      <dl className="maintenance-list__meta">
                        <div>
                          <dt>{t('maintenance.fields.date')}</dt>
                          <dd>{formatDate(item.date)}</dd>
                        </div>
                      </dl>

                      <label className="maintenance-board__status">
                        <span>{t('maintenance.fields.status')}</span>

                        <select
                          value={item.status ?? MaintenanceStatus.UPCOMING}
                          disabled={isUpdating}
                          onDragStart={(event) => event.preventDefault()}
                          onChange={(event) =>
                            onChangeStatus(item.id, event.target.value)
                          }
                        >
                          {statuses.map((value) => (
                            <option key={value} value={value}>
                              {t(`maintenance.statuses.${value}`)}
                            </option>
                          ))}
                        </select>
                      </label>
                    </article>
                  ))
                )}
              </div>
            </section>
          )
        })}
      </div>
    </>
  )
}
