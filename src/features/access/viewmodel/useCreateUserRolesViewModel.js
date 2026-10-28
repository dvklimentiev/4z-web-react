import { useEffect, useState } from 'react'
import useAccessDirectoryViewModel from './useAccessDirectoryViewModel'

export default function useCreateUserRolesViewModel({
  rolesApi,
  permissionsApi,
  enabled,
  targetUnitId,
  sessionUnitId,
  disabled = false,
}) {
  const directory = useAccessDirectoryViewModel('roles')
  const { load: loadRoles } = directory
  const [revision, setRevision] = useState(0)
  const [data, setData] = useState(null)
  const [draft, setDraft] = useState(null)

  const validUnit = Number.isSafeInteger(targetUnitId) && targetUnitId > 0

  const sameUnit = validUnit && targetUnitId === sessionUnitId
  const canLoad = enabled && sameUnit

  const requestKey = JSON.stringify([
    enabled,
    targetUnitId,
    sessionUnitId,
    revision,
  ])

  useEffect(() => {
    if (!canLoad) return

    let active = true
    const controller = new AbortController()

    Promise.all([
      loadRoles(),
      permissionsApi.check('access.roles.assign'),
    ]).then(
      ([roles, permission]) => {
        if (!active) return

        setData({
          api: rolesApi,
          permissionsApi,
          key: requestKey,
          roles,
          canAssign: permission.result === 1,
          error: null,
        })

        setDraft({
          key: requestKey,
          ids: [],
        })
      },
      (error) => {
        controller.abort()

        if (!active) return

        setData({
          api: rolesApi,
          permissionsApi,
          key: requestKey,
          roles: [],
          canAssign: false,
          error,
        })
      },
    )

    return () => {
      active = false
      controller.abort()
    }
  }, [rolesApi, permissionsApi, canLoad, requestKey, loadRoles])

  const isCurrent =
    canLoad &&
    data?.api === rolesApi &&
    data?.permissionsApi === permissionsApi &&
    data?.key === requestKey

  const isLoading = canLoad && (!isCurrent || directory.isLoading)
  const error = isCurrent ? directory.error || data.error : null

  const canAssign = Boolean(isCurrent && !isLoading && !error && data.canAssign)

  const selectedRoleIds = (
    isCurrent && draft?.key === requestKey ? draft.ids : []
  ).filter((id) =>
    directory.items.some(
      (role) =>
        role.id === id && (role.unit === null || role.unit === targetUnitId),
    ),
  )

  const options = (isCurrent ? directory.items : [])
    .filter((role) => role.unit === null || role.unit === targetUnitId)
    .map((role) => ({
      ...role,
      selected: selectedRoleIds.includes(role.id),
      canToggle: canAssign && !disabled,
    }))

  function toggleRole(roleId) {
    if (!options.find((role) => role.id === roleId)?.canToggle) {
      return
    }

    setDraft((current) => {
      const ids = current?.key === requestKey ? current.ids : []

      return {
        key: requestKey,
        ids: ids.includes(roleId)
          ? ids.filter((id) => id !== roleId)
          : [...ids, roleId],
      }
    })
  }

  function reset() {
    if (disabled) return

    setDraft(null)
    setRevision((current) => current + 1)
  }

  function reload() {
    if (disabled) return

    reset()
    return Promise.allSettled([directory.reload()])
  }

  return {
    options,
    selectedRoles: options.filter((role) => role.selected),
    selectedRoleIds,
    canAssign,
    isLoading,
    error,
    isSaving: disabled,
    canManage: false,
    canSave: false,
    needsReload: false,
    feedback: null,
    noticeKey: !validUnit
      ? 'accessUserRoles.chooseOrganization'
      : !sameUnit
        ? 'accessUserRoles.scope'
        : canAssign
          ? 'accessUserRoles.onCreate'
          : isCurrent && !error
            ? 'accessUserRoles.readOnly'
            : null,
    toggleRole,
    reload,
    reset,
  }
}
