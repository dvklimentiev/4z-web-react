import { useEffect, useState } from 'react'
import loadFeatureGroupMembers from '../model/service/loadFeatureGroupMembers'

export default function useFeatureGroupingViewModel({
  featuresApi,
  features,
  groups,
  groupId,
  selectedGroup,
  groupsLoading,
  groupsError,
  listLoading,
  listError,
  revision,
}) {
  const [isGrouped, setIsGrouped] = useState(true)
  const [expandedSections, setExpandedSections] = useState(() => new Set())
  const [result, setResult] = useState(null)

  const isVisible =
    !listLoading &&
    !listError &&
    (features.length > 0 ||
      (!groupsLoading && !groupsError && groups.length > 0))

  const groupIdsKey = JSON.stringify(groups.map((group) => group.id))

  const requestKey = JSON.stringify([groupIdsKey, revision])

  const enabled =
    isGrouped && isVisible && groupId === null && !groupsLoading && !groupsError

  useEffect(() => {
    if (!enabled) return

    const controller = new AbortController()

    loadFeatureGroupMembers({
      featuresApi,
      groupIds: JSON.parse(groupIdsKey),
      signal: controller.signal,
    }).then(
      (membership) => {
        if (controller.signal.aborted) return

        setResult({
          api: featuresApi,
          key: requestKey,
          signal: controller.signal,
          membership,
          error: null,
        })
      },
      (error) => {
        if (controller.signal.aborted) return

        setResult({
          api: featuresApi,
          key: requestKey,
          signal: controller.signal,
          membership: null,
          error,
        })
      },
    )

    return () => controller.abort()
  }, [enabled, featuresApi, groupIdsKey, requestKey])

  const isCurrent = Boolean(
    result &&
    result.api === featuresApi &&
    result.key === requestKey &&
    !result.signal.aborted,
  )

  const error = isGrouped
    ? groupsError || (enabled && isCurrent ? result.error : null)
    : null

  const isLoading = Boolean(
    isGrouped &&
    (groupsLoading || (groupId === null && !groupsError && !isCurrent)),
  )

  function toggleSection(id) {
    setExpandedSections((previous) => {
      const next = new Set(previous)

      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }

      return next
    })
  }

  let sections = []

  if (!isGrouped) {
    sections = features.length ? [{ id: 'all', rows: features }] : []
  } else if (!isLoading && !error && groupId !== null && selectedGroup) {
    sections = [
      {
        id: `group-${groupId}`,
        group: selectedGroup,
        name: selectedGroup.fullName || selectedGroup.name,
        rows: features,
      },
    ]
  } else if (!isLoading && !error && isCurrent) {
    const assigned = new Set()

    sections = groups.map((group) => {
      const ids = result.membership.get(group.id)

      for (const id of ids) {
        assigned.add(id)
      }

      return {
        id: `group-${group.id}`,
        group,
        name: group.fullName || group.name,
        rows: features.filter((feature) => ids.has(feature.id)),
      }
    })

    const ungrouped = features.filter((feature) => !assigned.has(feature.id))

    if (ungrouped.length > 0) {
      sections.push({
        id: 'ungrouped',
        rows: ungrouped,
      })
    }
  }

  return {
    isVisible,
    isGrouped,
    changeGrouping: setIsGrouped,
    isSectionExpanded: (id) => expandedSections.has(id),
    toggleSection,
    canEnable: !groupsLoading && !groupsError,
    isLoading,
    error,
    sections,
  }
}
