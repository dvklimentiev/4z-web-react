import { useEffect, useMemo, useState } from 'react'
import PermissionsApi from '../../access/model/api/permissionsApi'

const featureNames = {
  create: 'schemes.create',
  update: 'schemes.update',
  remove: 'schemes.remove',
}

function normalizeId(value) {
  if (typeof value !== 'number' && typeof value !== 'string') return null

  const id = Number(value)

  return Number.isSafeInteger(id) && id > 0 ? id : null
}

export default function useSchemesPermissionsViewModel({
  connector,
  userId,
  unitId,
}) {
  const permissionsApi = useMemo(
    () => new PermissionsApi(connector),
    [connector],
  )

  const [revision, setRevision] = useState(0)
  const [result, setResult] = useState(null)

  const currentUserId = normalizeId(userId)
  const currentUnitId = normalizeId(unitId)

  const hasContext = currentUserId !== null && currentUnitId !== null

  const requestKey = JSON.stringify([currentUserId, currentUnitId, revision])

  useEffect(() => {
    if (!hasContext) return

    let active = true
    const entries = Object.entries(featureNames)

    Promise.allSettled(
      entries.map(([, featureName]) => permissionsApi.check(featureName)),
    ).then((responses) => {
      if (!active) return

      const allowed = {}
      const errors = {}

      responses.forEach((response, index) => {
        const [action] = entries[index]

        allowed[action] =
          response.status === 'fulfilled' && response.value.result === 1

        if (response.status === 'rejected') {
          errors[action] = response.reason
        }
      })

      setResult({
        api: permissionsApi,
        key: requestKey,
        allowed,
        errors,
      })
    })

    return () => {
      active = false
    }
  }, [permissionsApi, hasContext, requestKey])

  const isCurrent =
    hasContext && result?.api === permissionsApi && result.key === requestKey

  return {
    canCreate: Boolean(isCurrent && result.allowed.create),
    canUpdate: Boolean(isCurrent && result.allowed.update),
    canRemove: Boolean(isCurrent && result.allowed.remove),

    isLoading: hasContext && !isCurrent,
    errors: isCurrent ? result.errors : {},

    contextError: hasContext
      ? null
      : { code: 'SCHEMES_ACCESS_CONTEXT_REQUIRED' },

    reload() {
      setRevision((current) => current + 1)
    },
  }
}
