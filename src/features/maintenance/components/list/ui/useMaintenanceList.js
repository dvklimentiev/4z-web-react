import { useEffect, useMemo, useRef, useState } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import MaintenanceRemoteAPI from '../../../model/remoteAPI'
import MaintenanceStatus from '../../../model/data/MaintenanceStatus'

function positiveId(value) {
  const number = Number(value)

  return Number.isInteger(number) && number > 0 ? number : null
}

export default function useMaintenanceList({
  unitId,
  equipmentId,
  dateStart = null,
  dateFinish = null,
}) {
  const api = useMemo(() => new MaintenanceRemoteAPI(ajwsx), [])

  const [revision, setRevision] = useState(0)
  const pending = useRef(false)

  const [mutation, setMutation] = useState({
    key: null,
    id: null,
    error: null,
  })
  const [result, setResult] = useState({
    key: null,
    items: [],
    error: null,
  })

  const unit = positiveId(unitId)
  const equipment = positiveId(equipmentId)
  const hasScope = unit !== null && equipment !== null

  const validRange = !(dateStart && dateFinish && dateStart > dateFinish)

  const requestKey = JSON.stringify([
    unit,
    equipment,
    dateStart,
    dateFinish,
    revision,
  ])

  useEffect(() => {
    if (unit === null || equipment === null || !validRange) {
      return undefined
    }

    let active = true

    api
      .findAll(
        { unit, equipment, dateStart, dateFinish },
        { isActive: () => active },
      )
      .then(
        (items) => {
          if (!active) return

          setResult({
            key: requestKey,
            items,
            error: null,
          })
        },
        (error) => {
          if (!active) return

          setResult({
            key: requestKey,
            items: [],
            error,
          })
        },
      )

    return () => {
      active = false
    }
  }, [api, unit, equipment, dateStart, dateFinish, validRange, requestKey])

  const isCurrent = result.key === requestKey

  async function changeStatus(workId, status) {
    if (pending.current || !hasScope || !validRange || !isCurrent) return

    if (!Object.values(MaintenanceStatus).includes(status)) return

    const item = result.items.find((row) => Number(row.id) === Number(workId))

    if (!item) return

    const previousStatus = item.status ?? MaintenanceStatus.UPCOMING

    if (previousStatus === status) return

    pending.current = true

    setMutation({
      key: requestKey,
      id: Number(item.id),
      error: null,
    })

    try {
      await api.update(item.id, { status })

      // Обновляем только статус нужной работы после ответа сервера.
      setResult((current) =>
        current.key === requestKey
          ? {
              ...current,
              items: current.items.map((row) =>
                Number(row.id) === Number(item.id) ? { ...row, status } : row,
              ),
            }
          : current,
      )
    } catch (error) {
      setMutation({
        key: requestKey,
        id: Number(item.id),
        error,
      })
    } finally {
      pending.current = false

      setMutation((current) =>
        current.key === requestKey ? { ...current, id: null } : current,
      )
    }
  }

  return {
    items: hasScope && validRange && isCurrent ? result.items : [],
    isLoading: hasScope && validRange && !isCurrent,
    error: !hasScope
      ? { code: 'scopeRequired' }
      : isCurrent
        ? result.error
        : null,
    changeStatus,
    isUpdating: mutation.id !== null,
    updatingId: mutation.key === requestKey ? mutation.id : null,
    updateError: mutation.key === requestKey ? mutation.error : null,
    reload: () => setRevision((current) => current + 1),
  }
}
