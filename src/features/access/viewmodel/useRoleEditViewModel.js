import { useEffect, useRef, useState } from 'react'
import usePermissionViewModel from './usePermissionViewModel'
import validateRole from '../model/validation/validateRole'
import updateRoleDetails from '../model/service/updateRoleDetails'

export default function useRoleEditViewModel({
  role,
  rolesApi,
  permissionsApi,
  onSaved,
}) {
  const permission = usePermissionViewModel({
    permissionsApi,
    featureName: 'access.roles.update',
  })

  const [editingRole, setEditingRole] = useState(null)
  const [values, setValues] = useState({
    name: '',
    description: '',
  })
  const [validationErrors, setValidationErrors] = useState({})
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [needsReload, setNeedsReload] = useState(false)

  const savingRef = useRef(false)
  const mountedRef = useRef(false)
  const controllerRef = useRef(null)

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
      controllerRef.current?.abort()
    }
  }, [])

  function open() {
    if (!permission.isAllowed || savingRef.current || needsReload) {
      return
    }

    setEditingRole(role)
    setValues({
      name: role.name,
      description: role.description,
    })
    setValidationErrors({})
    setError(null)
    setNotice(null)
  }

  function close() {
    if (!savingRef.current) {
      setEditingRole(null)
    }
  }

  function change(name, value) {
    if (savingRef.current || needsReload) return

    setValues((current) => ({ ...current, [name]: value }))
    setValidationErrors({})
    setError(null)
  }

  async function submit() {
    if (!editingRole || savingRef.current || needsReload) return

    if (!permission.isAllowed) {
      setError({ code: 1410 })
      return
    }

    const nextErrors = validateRole(values)
    setValidationErrors(nextErrors)
    setError(null)

    if (Object.keys(nextErrors).length) return

    const controller = new AbortController()
    controllerRef.current = controller
    savingRef.current = true
    setIsSaving(true)

    try {
      const result = await updateRoleDetails({
        rolesApi,
        role: editingRole,
        values,
        signal: controller.signal,
      })

      if (!mountedRef.current) return

      onSaved(result.role)
      setEditingRole(null)

      setNotice({
        kind: result.confirmed ? 'success' : 'error',
        key: result.confirmed
          ? 'saved'
          : result.conflict
            ? 'conflict'
            : result.error?.code === 1410
              ? 'denied'
              : 'notApplied',
      })
    } catch (requestError) {
      if (mountedRef.current) {
        setError(requestError)

        if (requestError.code === 'ROLE_UPDATE_UNCONFIRMED') {
          setNeedsReload(true)
          setNotice({
            kind: 'error',
            key: 'unconfirmed',
          })
        }
      }
    } finally {
      controllerRef.current = null
      savingRef.current = false

      if (mountedRef.current) {
        setIsSaving(false)
      }
    }
  }

  const hasChanges =
    Boolean(editingRole) &&
    (values.name.trim() !== editingRole.name ||
      values.description.trim() !== editingRole.description)

  return {
    values,
    validationErrors,
    error,
    notice,
    isSaving,
    needsReload,
    isOpen: Boolean(editingRole),
    canUpdate: permission.isAllowed,
    permissionError: permission.error,
    canSave: permission.isAllowed && hasChanges && !isSaving && !needsReload,
    open,
    close,
    change,
    submit,
  }
}
