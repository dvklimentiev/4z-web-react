import { useEffect, useMemo, useRef, useState } from 'react'
import {
  createAdminEquipmentErrorResult,
  getEquipmentUnitId,
  getPermissionUserId,
  getUserId,
  normalizePermission,
} from '../model/equipmentHelpers'

const EMPTY_ITEMS = []

export default function useAdminEquipmentPermissionsViewModel({
  api,
  usersApi,
  equipment,
  activeTab,
  tabRevision = 0,
  patchEquipment,
}) {
  const equipmentId = equipment?.id
  const unitId = getEquipmentUnitId(equipment)
  const canLoad = Boolean(equipmentId) && activeTab === 'permissions'

  const [revision, setRevision] = useState(0)
  const [result, setResult] = useState({
    api: null,
    usersApi: null,
    key: null,
    permissions: [],
    users: [],
    permissionsError: null,
    usersError: null,
  })

  const [pickerOpen, setPickerOpen] = useState(false)
  const [userPickerSearch, setUserPickerSearch] = useState('')
  const [selectedPermissionUserIds, setSelectedPermissionUserIds] = useState([])

  const [isPermissionsSaving, setIsPermissionsSaving] = useState(false)
  const [actionError, setActionError] = useState(null)
  const savingRef = useRef(false)

  const requestKey = JSON.stringify([
    equipmentId ?? null,
    unitId ?? null,
    tabRevision,
    revision,
  ])

  useEffect(() => {
    if (!canLoad) return

    let active = true

    async function load() {
      const [permissionsResult, usersResult] = await Promise.allSettled([
        api.fetchAdminEquipmentPermissions(equipmentId),
        unitId
          ? usersApi.findAdminUsers({ unit: unitId, page: 0 })
          : Promise.reject(
              createAdminEquipmentErrorResult(
                'adminEquipmentEquipmentOrganizationNotFound',
              ),
            ),
      ])

      if (!active) return

      const users = usersResult.status === 'fulfilled' ? usersResult.value : []

      const permissionItems =
        permissionsResult.status === 'fulfilled' ? permissionsResult.value : []

      const permissions = permissionItems
        .map((permission) => normalizePermission(permission, users))
        .filter((permission) => getPermissionUserId(permission))

      setResult({
        api,
        usersApi,
        key: requestKey,
        permissions,
        users,
        permissionsError:
          permissionsResult.status === 'rejected'
            ? permissionsResult.reason
            : null,
        usersError:
          usersResult.status === 'rejected' ? usersResult.reason : null,
      })

      if (permissionsResult.status === 'fulfilled') {
        patchEquipment({ permission: permissionItems.length })
      }
    }

    load()

    return () => {
      active = false
    }
  }, [api, usersApi, canLoad, equipmentId, unitId, requestKey, patchEquipment])

  const isCurrent =
    canLoad &&
    result.api === api &&
    result.usersApi === usersApi &&
    result.key === requestKey

  const permissions = isCurrent ? result.permissions : EMPTY_ITEMS
  const users = isCurrent ? result.users : EMPTY_ITEMS

  const isPermissionsLoading = canLoad && !isCurrent
  const isUsersLoading = isPermissionsLoading && Boolean(unitId)

  const permissionsReady = isCurrent && !result.permissionsError
  const usersReady = permissionsReady && !result.usersError

  const permissionsError =
    actionError ||
    (isCurrent ? result.permissionsError || result.usersError : null)

  const permissionUserIds = useMemo(
    () =>
      new Set(
        permissions.map((permission) =>
          String(getPermissionUserId(permission)),
        ),
      ),
    [permissions],
  )

  const isAllAllowed =
    users.length > 0 &&
    users.every((user) => permissionUserIds.has(String(getUserId(user))))

  const availableUsers = users.filter(
    (user) =>
      getUserId(user) != null &&
      !permissionUserIds.has(String(getUserId(user))),
  )

  const query = userPickerSearch.trim().toLowerCase()

  const filteredAvailableUsers = availableUsers.filter(
    (user) =>
      !query ||
      [user.name, user.email, user.phone].some((value) =>
        String(value ?? '')
          .toLowerCase()
          .includes(query),
      ),
  )

  function resetPicker() {
    setPickerOpen(false)
    setSelectedPermissionUserIds([])
    setUserPickerSearch('')
  }

  function openUserPicker() {
    if (!usersReady || savingRef.current) return

    setSelectedPermissionUserIds([])
    setUserPickerSearch('')
    setActionError(null)
    setPickerOpen(true)
  }

  function closeUserPicker() {
    if (savingRef.current) return

    resetPicker()
  }

  function changeUserPickerSearch(value) {
    if (savingRef.current) return

    setUserPickerSearch(value)
  }

  function togglePickerUser(userId) {
    if (savingRef.current) return

    const id = String(userId)

    if (!availableUsers.some((user) => String(getUserId(user)) === id)) {
      return
    }

    setSelectedPermissionUserIds((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id],
    )
  }

  async function runMutation(action, closePicker = false) {
    if (!permissionsReady || savingRef.current) return false

    savingRef.current = true
    setIsPermissionsSaving(true)
    setActionError(null)

    try {
      await action()

      if (closePicker) {
        resetPicker()
      }

      return true
    } catch (error) {
      setActionError(error)
      return false
    } finally {
      // Обновляем права и после частично выполненной операции.
      setRevision((current) => current + 1)
      savingRef.current = false
      setIsPermissionsSaving(false)
    }
  }

  function addSelectedPermissions() {
    if (!usersReady) return false

    const ids = availableUsers
      .map(getUserId)
      .filter((id) => selectedPermissionUserIds.includes(String(id)))
      .map(Number)

    if (!ids.length) return false

    return runMutation(
      () => api.addAdminEquipmentPermissions(equipmentId, ids),
      true,
    )
  }

  function removePermission(userId) {
    if (!permissionUserIds.has(String(userId))) return false

    return runMutation(() =>
      api.removeAdminEquipmentPermission(equipmentId, userId),
    )
  }

  function toggleAllPermissions(checked) {
    if (checked && !usersReady) return false

    return runMutation(async () => {
      if (checked) {
        const missingIds = availableUsers.map(getUserId).map(Number)

        if (missingIds.length) {
          await api.addAdminEquipmentPermissions(equipmentId, missingIds)
        }
      } else {
        for (const userId of permissionUserIds) {
          await api.removeAdminEquipmentPermission(equipmentId, userId)
        }
      }
    })
  }

  return {
    permissions,
    users,
    permissionsError,
    isPermissionsLoading,
    isPermissionsSaving,
    isUsersLoading,
    isAllAllowed,
    canAddUsers: usersReady,
    canToggleAllPermissions: usersReady,

    isUserPickerOpen: canLoad && pickerOpen,
    userPickerSearch,
    selectedPermissionUserIds,
    filteredAvailableUsers,

    openUserPicker,
    closeUserPicker,
    changeUserPickerSearch,
    togglePickerUser,
    addSelectedPermissions,
    removePermission,
    toggleAllPermissions,
  }
}
