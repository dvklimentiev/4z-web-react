import { useEffect, useRef, useState } from 'react'
import usePermissionViewModel from './usePermissionViewModel'
import removeRole from '../model/service/removeRole'
import useAccessDirectories from './useAccessDirectories'

export default function useRoleRemoveViewModel({
  role,
  rolesApi,
  permissionsApi,
  onChanged,
  onRemoved,
}) {
  const directories = useAccessDirectories()
  const permission = usePermissionViewModel({
    permissionsApi,
    featureName: 'access.roles.remove',
  })

  const [target, setTarget] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)
  const [needsReload, setNeedsReload] = useState(false)

  const savingRef = useRef(false)
  const completedRef = useRef(false)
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
    if (
      !permission.isAllowed ||
      savingRef.current ||
      completedRef.current ||
      needsReload
    ) {
      return
    }

    setTarget(role)
    setError(null)
    setNotice(null)
  }

  function close() {
    if (!savingRef.current) {
      setTarget(null)
    }
  }

  async function submit() {
    if (!target || savingRef.current || completedRef.current || needsReload) {
      return
    }

    if (!permission.isAllowed) {
      setError({ code: 1410 })
      return
    }

    const controller = new AbortController()
    controllerRef.current = controller
    savingRef.current = true

    setIsSaving(true)
    setError(null)

    let result

    try {
      result = await removeRole({
        rolesApi,
        role: target,
        signal: controller.signal,
      })

      if (result.removed) {
        completedRef.current = true
      }
    } catch (requestError) {
      if (mountedRef.current) {
        setError(requestError)

        if (requestError.code === 'ROLE_REMOVE_UNCONFIRMED') {
          setNeedsReload(true)
          setNotice('unconfirmed')
        }
      }
    } finally {
      controllerRef.current = null
      savingRef.current = false

      if (mountedRef.current) {
        setIsSaving(false)
      }
    }

    if (!result || !mountedRef.current) return

    if (result.removed) {
      Promise.allSettled([directories.reload('roles')])
      onRemoved()
    } else {
      onChanged(result.role)
      setTarget(null)

      setNotice(
        result.conflict
          ? 'conflict'
          : result.error?.code === 1410
            ? 'denied'
            : 'notRemoved',
      )
    }
  }

  return {
    target,
    isOpen: Boolean(target),
    isSaving,
    error,
    notice,
    needsReload,
    canRemove: permission.isAllowed,
    permissionError: permission.error,
    open,
    close,
    submit,
  }
}
