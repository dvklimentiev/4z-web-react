import { useEffect, useMemo, useState } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import MaintenanceRemoteAPI from '../../../model/remoteAPI'

function positiveId(value) {
  const number = Number(value)

  return Number.isInteger(number) && number > 0 ? number : null
}

export default function useMaintenanceList({ unitId, parentId }) {
  const api = useMemo(() => new MaintenanceRemoteAPI(ajwsx), [])

  const [revision, setRevision] = useState(0)
  const [result, setResult] = useState({
    key: null,
    items: [],
    error: null,
  })

  const unit = positiveId(unitId)
  const parent = positiveId(parentId)
  const hasScope = unit !== null && parent !== null

  const requestKey = JSON.stringify([unit, parent, revision])

  useEffect(() => {
    if (unit === null || parent === null) return undefined

    let active = true

    // Временно загружаем работы всей организации без parent.
    api.findAll({ unit }, { isActive: () => active }).then(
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
  }, [api, unit, parent, requestKey])

  const isCurrent = result.key === requestKey

  return {
    items: hasScope && isCurrent ? result.items : [],
    isLoading: hasScope && !isCurrent,
    error: !hasScope
      ? { code: 'scopeRequired' }
      : isCurrent
        ? result.error
        : null,
    reload: () => setRevision((current) => current + 1),
  }
}
