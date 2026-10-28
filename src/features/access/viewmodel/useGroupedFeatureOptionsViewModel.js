import { useEffect, useState } from 'react'
import useAccessDirectoryViewModel from './useAccessDirectoryViewModel'
import loadFeatureGroupMembers from '../model/service/loadFeatureGroupMembers'

export default function useGroupedFeatureOptionsViewModel({
  featuresApi,
  features,
}) {
  const groupsDirectory = useAccessDirectoryViewModel('featureGroups')
  const groups = groupsDirectory.items
  const loadGroups = groupsDirectory.load

  const [result, setResult] = useState(null)

  const enabled =
    Boolean(featuresApi) && !groupsDirectory.isLoading && !groupsDirectory.error

  useEffect(() => {
    loadGroups().catch(() => {})
  }, [loadGroups])

  useEffect(() => {
    if (!enabled) return

    const controller = new AbortController()

    loadFeatureGroupMembers({
      featuresApi,
      groupIds: groups.map((group) => group.id),
      signal: controller.signal,
    }).then(
      (membership) => {
        if (controller.signal.aborted) return

        setResult({
          api: featuresApi,
          groups,
          features,
          signal: controller.signal,
          membership,
          error: null,
        })
      },
      (error) => {
        if (controller.signal.aborted) return

        setResult({
          api: featuresApi,
          groups,
          features,
          signal: controller.signal,
          membership: null,
          error,
        })
      },
    )

    return () => controller.abort()
  }, [enabled, featuresApi, groups, features])

  const current = Boolean(
    enabled &&
    result?.api === featuresApi &&
    result.groups === groups &&
    result.features === features &&
    !result.signal.aborted,
  )

  const error =
    groupsDirectory.error ||
    (!featuresApi ? new Error('Features API is unavailable') : null) ||
    (current ? result.error : null)

  const isLoading = groupsDirectory.isLoading || (enabled && !current)
  const sections = []

  if (current && !error) {
    const assigned = new Set()

    for (const group of groups) {
      const ids = result.membership.get(group.id) ?? new Set()
      const rows = features.filter((feature) => ids.has(feature.id))

      for (const feature of rows) {
        assigned.add(feature.id)
      }

      if (rows.length > 0) {
        sections.push({
          id: `group-${group.id}`,
          label: group.fullName || group.name,
          rows,
        })
      }
    }

    const rows = features.filter((feature) => !assigned.has(feature.id))

    if (rows.length > 0) {
      sections.push({
        id: 'ungrouped',
        label: null,
        rows,
      })
    }
  }

  return { sections, isLoading, error }
}
