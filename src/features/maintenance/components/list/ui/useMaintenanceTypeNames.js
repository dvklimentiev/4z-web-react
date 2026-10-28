import { useEffect, useMemo, useState } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import MaintenanceRemoteAPI from '../../../model/remoteAPI'

export default function useMaintenanceTypeNames(typeIds, revision = 0) {
  const api = useMemo(() => new MaintenanceRemoteAPI(ajwsx), [])
  const [result, setResult] = useState({
    key: null,
    names: {},
  })

  const key = JSON.stringify(
    [...new Set(typeIds.map(Number))]
      .filter((id) => Number.isInteger(id) && id > 0)
      .sort((a, b) => a - b),
  )

  useEffect(() => {
    let active = true

    Promise.all(
      JSON.parse(key).map(async (id) => {
        try {
          const item = await api.getType(id)
          return [id, item.name || null]
        } catch {
          return [id, null]
        }
      }),
    ).then((entries) => {
      if (active) {
        setResult({
          key,
          names: Object.fromEntries(entries),
        })
      }
    })

    return () => {
      active = false
    }
  }, [api, key, revision])

  return result.key === key ? result.names : {}
}
