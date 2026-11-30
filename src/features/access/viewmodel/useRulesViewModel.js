import { useMemo, useState } from 'react'
import useAccessListQuery from './useAccessListQuery'
import useAccessDirectoryViewModel from './useAccessDirectoryViewModel'
import useRuleActionsViewModel from './useRuleActionsViewModel'
import useRuleCreateViewModel from './useRuleCreateViewModel'
import usePermissionPlaygroundViewModel from './usePermissionPlaygroundViewModel'

const emptyFilter = {
  featureId: null,
  roleId: null,
  userId: null,
  level: null,
}

export default function useRulesViewModel({
  rulesApi,
  permissionsApi,
  rolesApi,
  featuresViewModel,
  enabled = false,
}) {
  const [draft, setDraft] = useState({ ...emptyFilter })
  const [filter, setFilter] = useState({ ...emptyFilter })
  const [revision, setRevision] = useState(0)

  const featuresQuery = useAccessDirectoryViewModel('features')
  const groupsQuery = useAccessDirectoryViewModel('featureGroups')
  const rolesQuery = useAccessDirectoryViewModel('roles')
  const usersQuery = useAccessDirectoryViewModel('users')

  const rulesQuery = useAccessListQuery({
    api: rulesApi,
    filter,
    revision,
    enabled,
  })

  const actions = useRuleActionsViewModel({
    rulesApi,
    permissionsApi,
    revision,
    listLoading: rulesQuery.isLoading,
    listError: rulesQuery.error,
    enabled,
    onChanged: () => setRevision((current) => current + 1),
  })

  const features = featuresQuery.items
  const groups = groupsQuery.items
  const roles = rolesQuery.items
  const users = usersQuery.items

  const cachedFeaturesViewModel = {
    featuresApi: featuresViewModel.featuresApi,
    featureGroupsApi: featuresViewModel.featureGroupsApi,
    allFeatures: features,
    groups,
    isLoading: featuresQuery.isLoading,
    error: featuresQuery.error,
    groupsLoading: groupsQuery.isLoading,
    groupsError: groupsQuery.error,
  }

  const create = useRuleCreateViewModel({
    rulesApi,
    rolesApi,
    permissionsApi,
    featuresViewModel: cachedFeaturesViewModel,
    rolesQuery,
    usersQuery,
    revision,
    listLoading: rulesQuery.isLoading,
    listError: rulesQuery.error,
    enabled,
    isUnfiltered: Object.values(filter).every((value) => value === null),
    onCreated: () => setRevision((current) => current + 1),
  })

  const playground = usePermissionPlaygroundViewModel({
    permissionsApi,
    featuresApi: featuresViewModel.featuresApi,
    features,
    featuresLoading: featuresQuery.isLoading,
    featuresError: featuresQuery.error,
    users,
    usersLoading: usersQuery.isLoading,
    usersError: usersQuery.error,
    revision: JSON.stringify([revision, featuresViewModel.revision]),
    enabled,
  })

  const featuresById = useMemo(
    () => new Map(features.map((item) => [item.id, item])),
    [features],
  )

  const groupsById = useMemo(
    () => new Map(groups.map((item) => [item.id, item])),
    [groups],
  )

  const rolesById = useMemo(
    () => new Map(roles.map((item) => [item.id, item])),
    [roles],
  )

  const usersById = useMemo(
    () => new Map(users.map((item) => [item.id, item])),
    [users],
  )

  function changeFilter(field, value) {
    if (!Object.hasOwn(emptyFilter, field)) return

    let next = null

    if (value !== '' && value !== null) {
      if (field === 'level') {
        if (value !== 'allow' && value !== 'deny') return

        next = value
      } else {
        if (typeof value !== 'string' && typeof value !== 'number') return

        next = Number(value)

        if (!Number.isSafeInteger(next) || next <= 0) return
      }
    }

    setDraft((current) => ({ ...current, [field]: next }))
  }

  function applyFilters() {
    setFilter({ ...draft })
  }

  function resetFilters() {
    setDraft({ ...emptyFilter })
    setFilter({ ...emptyFilter })
  }

  function reload() {
    actions.reloadPermissions()
    create.reloadPermission()
    playground.reloadPermission()
    setRevision((current) => current + 1)

    return Promise.allSettled([
      featuresQuery.reload(),
      groupsQuery.reload(),
      rolesQuery.reload(),
      usersQuery.reload(),
    ])
  }

  return {
    playground,
    create,
    actions,
    draft,
    filter,
    features,
    groups,
    roles,
    users,

    rows: rulesQuery.items.map((rule) => ({
      ...rule,
      action: featuresById.get(rule.feature) ?? null,
      actionGroup: groupsById.get(rule.featureGroup) ?? null,
      roleDetails: rolesById.get(rule.role) ?? null,
      userDetails: usersById.get(rule.user) ?? null,
    })),

    isLoading: rulesQuery.isLoading,
    error: rulesQuery.error,

    directoriesLoading:
      featuresQuery.isLoading ||
      groupsQuery.isLoading ||
      rolesQuery.isLoading ||
      usersQuery.isLoading,

    directoryError:
      featuresQuery.error ||
      groupsQuery.error ||
      rolesQuery.error ||
      usersQuery.error,

    changeFilter,
    applyFilters,
    resetFilters,
    reload,
  }
}
