import { useEffect, useMemo, useState } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import MaintenanceRemoteAPI from '../../../../maintenance/model/remoteAPI'

export default function useMaintenanceCalendar(unitId) {
  const api = useMemo(() => new MaintenanceRemoteAPI(ajwsx), [])
  const unit = Number(unitId)
  const validUnit = Number.isInteger(unit) && unit > 0

  const [result, setResult] = useState({
    unit: null,
    items: [],
    error: null,
  })

  useEffect(() => {
    if (!validUnit) return undefined

    let active = true

    api.findAll({ unit }, { isActive: () => active }).then(
      (items) => {
        if (active) {
          setResult({ unit, items, error: null })
        }
      },
      (error) => {
        if (active) {
          setResult({ unit, items: [], error })
        }
      },
    )

    return () => {
      active = false
    }
  }, [api, unit, validUnit])

  const isCurrent = validUnit && result.unit === unit

  return {
    items: isCurrent ? result.items : [],
    isLoading: validUnit && !isCurrent,
    error: !validUnit
      ? { code: 'scopeRequired' }
      : isCurrent
        ? result.error
        : null,
  }
}
