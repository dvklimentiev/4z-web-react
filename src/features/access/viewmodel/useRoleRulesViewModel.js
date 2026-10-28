import { useEffect, useMemo, useState } from 'react'
import useAccessDirectoryViewModel from './useAccessDirectoryViewModel'

export default function useRoleRulesViewModel({ rulesApi, roleId }) {
  const featuresDirectory = useAccessDirectoryViewModel('features')
  const groupsDirectory = useAccessDirectoryViewModel('featureGroups')

  const [revision, setRevision] = useState(0)
  const [result, setResult] = useState(null)

  const isValidId = Number.isSafeInteger(roleId) && roleId > 0
  const requestKey = JSON.stringify([roleId, revision])

  useEffect(() => {
    if (!isValidId) return

    const controller = new AbortController()

    rulesApi.findAll({ roleId }, { signal: controller.signal }).then(
      (rules) => {
        if (controller.signal.aborted) return

        const error = rules.some((rule) => rule.role !== roleId)
          ? new Error('Сервер вернул правила другой роли')
          : null

        setResult({
          rulesApi,
          key: requestKey,
          rules: error ? [] : rules,
          error,
        })
      },
      (error) => {
        if (controller.signal.aborted) return

        setResult({
          rulesApi,
          key: requestKey,
          rules: [],
          error,
        })
      },
    )

    return () => controller.abort()
  }, [rulesApi, roleId, isValidId, requestKey])

  const isCurrent =
    isValidId && result?.rulesApi === rulesApi && result?.key === requestKey

  const featuresById = useMemo(
    () => new Map(featuresDirectory.items.map((item) => [item.id, item])),
    [featuresDirectory.items],
  )

  const groupsById = useMemo(
    () => new Map(groupsDirectory.items.map((item) => [item.id, item])),
    [groupsDirectory.items],
  )

  function acceptRules(rules) {
    if (rules.some((rule) => rule.role !== roleId)) return

    setResult((current) =>
      current?.rulesApi === rulesApi && current.key === requestKey
        ? { ...current, rules }
        : current,
    )
  }

  function reloadRules() {
    setRevision((current) => current + 1)
  }

  function reload() {
    reloadRules()

    return Promise.allSettled([
      featuresDirectory.reload(),
      groupsDirectory.reload(),
    ])
  }

  return {
    acceptRules,
    features: featuresDirectory.items,

    featuresReady: featuresDirectory.isLoaded && !featuresDirectory.error,

    rows: isCurrent
      ? result.rules.map((rule) => ({
          ...rule,
          action: featuresById.get(rule.feature) ?? null,
          actionGroup: groupsById.get(rule.featureGroup) ?? null,
        }))
      : [],

    isLoading: isValidId && !isCurrent,

    error: !isValidId
      ? { code: 'INVALID_ROLE_ID' }
      : isCurrent
        ? result.error
        : null,

    directoriesLoading:
      featuresDirectory.isLoading || groupsDirectory.isLoading,

    directoryError: featuresDirectory.error || groupsDirectory.error,

    reloadRules,
    reload,
  }
}
