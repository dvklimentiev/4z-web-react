import { useEffect, useRef, useState } from 'react'
import updateUserRoles from '../model/service/updateUserRoles'
import useAccessDirectoryViewModel from './useAccessDirectoryViewModel'

export default function useUserRolesViewModel({
  rolesApi,
  permissionsApi,
  userId,
  userUnitId,
  sessionUnitId,
  readOnly = false,
  disabled = false,
  onSavingChange,
}) {
  const directory = useAccessDirectoryViewModel('roles')
  const { load: loadRoles } = directory
  const [revision, setRevision] = useState(0)
  const [data, setData] = useState(null)
  const [draft, setDraft] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const [isSaving, setIsSaving] = useState(false)

  const mountedRef = useRef(false)
  const savingRef = useRef(false)

  const isValidUserId = Number.isSafeInteger(userId) && userId > 0

  const sameUnit =
    Number.isSafeInteger(userUnitId) &&
    userUnitId > 0 &&
    userUnitId === sessionUnitId

  const editable = !readOnly && sameUnit

  const requestKey = JSON.stringify([
    userId,
    userUnitId,
    sessionUnitId,
    readOnly,
    revision,
  ])

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    if (!isValidUserId) return

    let active = true
    const controller = new AbortController()
    const denied = { result: 0 }

    Promise.all([
      loadRoles(),
      rolesApi.forUser(userId),
      editable ? permissionsApi.check('access.roles.assign') : denied,
      editable ? permissionsApi.check('access.roles.unassign') : denied,
    ]).then(
      ([roles, assigned, assignPermission, unassignPermission]) => {
        if (!active) return

        setData({
          api: rolesApi,
          permissionsApi,
          key: requestKey,
          roles,
          assigned,
          canAssign: assignPermission.result === 1,
          canUnassign: unassignPermission.result === 1,
          error: null,
        })

        setDraft({
          key: requestKey,
          ids: assigned.map((role) => role.id),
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
          assigned: [],
          canAssign: false,
          canUnassign: false,
          error,
        })
      },
    )

    return () => {
      active = false
      controller.abort()
    }
  }, [
    rolesApi,
    permissionsApi,
    userId,
    isValidUserId,
    editable,
    requestKey,
    loadRoles,
  ])

  const isCurrent =
    data?.api === rolesApi &&
    data?.permissionsApi === permissionsApi &&
    data?.key === requestKey

  const isLoading = isValidUserId && (!isCurrent || directory.isLoading)

  const error = !isValidUserId
    ? { code: 'INVALID_USER_ID' }
    : isCurrent
      ? directory.error || data.error
      : null

  const assigned = isCurrent ? data.assigned : []

  const selectedIds = isCurrent && draft?.key === requestKey ? draft.ids : []

  const currentFeedback = feedback?.key === requestKey ? feedback : null

  const needsReload = Boolean(currentFeedback?.needsReload)

  const canManage =
    isCurrent &&
    !isLoading &&
    !error &&
    editable &&
    (data.canAssign || data.canUnassign)

  const byId = new Map()

  if (isCurrent) {
    for (const role of directory.items) {
      if (role.unit === null || role.unit === userUnitId) {
        byId.set(role.id, role)
      }
    }

    for (const role of assigned) {
      byId.set(role.id, directory.byId(role.id) ?? role)
    }
  }

  const options = [...byId.values()].map((role) => ({
    ...role,
    selected: selectedIds.includes(role.id),
    canToggle:
      canManage &&
      !disabled &&
      !isSaving &&
      !needsReload &&
      (assigned.some((item) => item.id === role.id)
        ? data.canUnassign
        : data.canAssign),
  }))

  const hasChanges =
    assigned.some((role) => !selectedIds.includes(role.id)) ||
    selectedIds.some((id) => !assigned.some((role) => role.id === id))

  const canSave =
    canManage && hasChanges && !disabled && !isSaving && !needsReload

  function toggleRole(roleId) {
    if (
      savingRef.current ||
      !options.find((role) => role.id === roleId)?.canToggle
    ) {
      return
    }

    setDraft((current) => ({
      key: requestKey,
      ids: current.ids.includes(roleId)
        ? current.ids.filter((id) => id !== roleId)
        : [...current.ids, roleId],
    }))

    setFeedback(null)
  }

  function reload() {
    if (!savingRef.current) {
      setRevision((current) => current + 1)
      return Promise.allSettled([directory.reload()])
    }
  }

  async function save() {
    if (!canSave || savingRef.current) return

    savingRef.current = true
    setIsSaving(true)
    setFeedback(null)
    onSavingChange?.(true)

    try {
      const saved = await updateUserRoles({
        rolesApi,
        userId,
        previousRoleIds: assigned.map((role) => role.id),
        nextRoleIds: selectedIds,
        canAssign: data.canAssign,
        canUnassign: data.canUnassign,
      })

      if (!mountedRef.current) return

      setData((current) =>
        current?.key === requestKey && current.api === rolesApi
          ? { ...current, assigned: saved.roles }
          : current,
      )

      setDraft({
        key: requestKey,
        ids: saved.roles.map((role) => role.id),
      })

      setFeedback({
        key: requestKey,
        kind: saved.error || !saved.confirmed ? 'error' : 'success',
        messageKey:
          saved.error || !saved.confirmed
            ? 'accessUserRoles.errors.partial'
            : 'accessUserRoles.saved',
      })
    } catch (saveError) {
      if (!mountedRef.current) return

      setFeedback({
        key: requestKey,
        kind: 'error',
        messageKey:
          saveError.code === 1410
            ? 'accessUserRoles.errors.denied'
            : 'accessUserRoles.errors.refreshRequired',
        needsReload: saveError.code !== 1410,
      })
    } finally {
      savingRef.current = false

      if (mountedRef.current) {
        setIsSaving(false)
      }

      onSavingChange?.(false)
    }
  }

  return {
    options,
    selectedRoles: options.filter((role) => role.selected),
    isLoading,
    error,
    isSaving,
    canManage,
    canSave,
    needsReload,
    feedback: currentFeedback,
    noticeKey: readOnly
      ? 'accessUserRoles.self'
      : !sameUnit
        ? 'accessUserRoles.scope'
        : isCurrent && !error && !canManage
          ? 'accessUserRoles.readOnly'
          : null,
    toggleRole,
    reload,
    save,
  }
}
