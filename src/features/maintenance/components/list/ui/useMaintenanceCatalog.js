import { useEffect, useMemo, useState } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import MaintenanceRemoteAPI from '../../../model/remoteAPI'

export default function useMaintenanceCatalog(unitId, enabled = true) {
  const api = useMemo(() => new MaintenanceRemoteAPI(ajwsx), [])
  const [revision, setRevision] = useState(0)
  const [result, setResult] = useState({
    key: null,
    items: [],
    error: null,
  })

  const unit = Number(unitId)
  const validUnit = Number.isInteger(unit) && unit > 0
  const key = JSON.stringify([unit, revision])

  useEffect(() => {
    if (!enabled || !validUnit) return undefined

    let active = true

    api.listTypes(unit, { isActive: () => active }).then(
      (items) => {
        if (active) {
          setResult({ key, items, error: null })
        }
      },
      (error) => {
        if (active) {
          setResult({ key, items: [], error })
        }
      },
    )

    return () => {
      active = false
    }
  }, [api, unit, key, enabled, validUnit])

  const current = result.key === key

  return {
    items: enabled && current ? result.items : [],
    isLoading: enabled && validUnit && !current,
    error: !validUnit
      ? { code: 'scopeRequired' }
      : current
        ? result.error
        : null,
    reload: () => setRevision((value) => value + 1),
  }
}
