import { useEffect, useRef, useState } from 'react'
import usePermissionViewModel from './usePermissionViewModel'

export default function usePermissionPlaygroundViewModel({
  permissionsApi,
  featuresApi,
  features,
  featuresLoading,
  featuresError,
  users,
  usersLoading,
  usersError,
  revision,
  enabled,
}) {
  const [values, setValues] = useState({
    mode: 'self',
    userId: '',
    featureName: '',
  })

  const [snapshot, setSnapshot] = useState(null)
  const pendingRef = useRef(null)
  const controllerRef = useRef(null)
  const mountedRef = useRef(false)

  const permission = usePermissionViewModel({
    permissionsApi,
    featureName: values.mode === 'self' ? 'access.check' : 'access.check.user',
  })

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
      controllerRef.current?.abort()
      controllerRef.current = null
      pendingRef.current = null
    }
  }, [permissionsApi, enabled, revision])

  const requestKey = JSON.stringify([values, revision, enabled])

  const isCurrent = Boolean(
    enabled &&
    snapshot?.api === permissionsApi &&
    snapshot.key === requestKey &&
    !snapshot.signal.aborted,
  )

  const isChecking = isCurrent && snapshot.isChecking

  const optionsLoading =
    featuresLoading || (values.mode === 'user' && usersLoading)

  const optionsError =
    featuresError || (values.mode === 'user' ? usersError : null)

  const validSelection =
    features.some((item) => item.name === values.featureName) &&
    (values.mode === 'self' ||
      users.some((item) => item.id === Number(values.userId)))

  function clearRequest() {
    controllerRef.current?.abort()
    controllerRef.current = null
    pendingRef.current = null
    setSnapshot(null)
  }

  function change(field, value) {
    if (!['mode', 'userId', 'featureName'].includes(field)) return

    if (typeof value !== 'string') return

    if (field === 'mode' && !['self', 'user'].includes(value)) return

    clearRequest()

    setValues((current) => ({
      ...current,
      [field]: value,
      ...(field === 'mode' ? { userId: '' } : {}),
    }))
  }

  async function check() {
    if (
      !mountedRef.current ||
      !enabled ||
      !permission.isAllowed ||
      optionsLoading ||
      optionsError ||
      !validSelection
    )
      return

    if (pendingRef.current?.key === requestKey) return

    controllerRef.current?.abort()

    const controller = new AbortController()
    controllerRef.current = controller
    pendingRef.current = {
      controller,
      key: requestKey,
    }

    const base = {
      api: permissionsApi,
      key: requestKey,
      signal: controller.signal,
    }

    setSnapshot({
      ...base,
      isChecking: true,
      permission: null,
      error: null,
    })

    try {
      const result =
        values.mode === 'self'
          ? await permissionsApi.check(values.featureName)
          : await permissionsApi.checkUser(
              Number(values.userId),
              values.featureName,
            )

      if (!mountedRef.current || controller.signal.aborted) return

      setSnapshot({
        ...base,
        isChecking: false,
        permission: result,
        error: null,
      })
    } catch (error) {
      if (!mountedRef.current || controller.signal.aborted) return

      setSnapshot({
        ...base,
        isChecking: false,
        permission: null,
        error,
      })
    } finally {
      if (pendingRef.current?.controller === controller) {
        pendingRef.current = null
      }
    }
  }

  return {
    values,
    featuresApi,
    features,
    users,
    optionsLoading,
    optionsError,
    isChecking,
    permissionLoading: permission.isLoading,
    permissionError: permission.error,
    canUse: permission.isAllowed,

    canCheck:
      enabled &&
      permission.isAllowed &&
      !optionsLoading &&
      !optionsError &&
      validSelection &&
      !isChecking,

    result: isCurrent ? snapshot.permission : null,
    error: isCurrent ? snapshot.error : null,

    change,
    check,

    reloadPermission() {
      clearRequest()
      permission.reload()
    },
  }
}
