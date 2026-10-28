import { useEffect, useRef, useState } from 'react'
import usePermissionViewModel from './usePermissionViewModel'
import RoleRuleJSONEncoder from '../model/coder/RoleRuleJSONEncoder'

const initialValues = {
  featureName: '',
  level: 'allow',
  priority: '0',
}

export default function useRoleRuleCreateViewModel({
  role,
  rolesApi,
  rulesApi,
  features,
  permissionsApi,
  onCreated,
}) {
  const permission = usePermissionViewModel({
    permissionsApi,
    featureName: 'access.rules.create',
  })

  const [isOpen, setIsOpen] = useState(false)
  const [values, setValues] = useState(initialValues)
  const [error, setError] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [uncertain, setUncertain] = useState(false)

  const savingRef = useRef(false)
  const mountedRef = useRef(false)

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
    }
  }, [])

  function change(name, value) {
    if (savingRef.current || uncertain) return

    setValues((current) => ({ ...current, [name]: value }))
    setError(null)
  }

  async function submit() {
    if (savingRef.current || uncertain) return

    if (!permission.isAllowed) {
      setError({ code: 1410 })
      return
    }

    let request

    try {
      if (!features.some((feature) => feature.name === values.featureName)) {
        throw new Error('Выберите действие из списка')
      }

      if (!values.priority.trim()) {
        throw new Error('Укажите приоритет')
      }

      request = RoleRuleJSONEncoder.default({
        ...values,
        roleName: role.name,
        priority: Number(values.priority),
      })
    } catch (validationError) {
      setError(validationError)
      return
    }

    savingRef.current = true
    setIsSaving(true)
    setError(null)

    let createRequested = false
    let created = false

    try {
      const catalog = await rolesApi.findAll()

      if (!mountedRef.current) return

      const matches = catalog.filter((item) => item.name === request.roleName)

      if (matches.length !== 1 || matches[0].id !== role.id) {
        throw Object.assign(new Error(), {
          code: 'RULE_ROLE_AMBIGUOUS',
        })
      }

      createRequested = true
      await rulesApi.create(request)
      created = true
    } catch (requestError) {
      if (mountedRef.current) {
        const unconfirmed =
          createRequested &&
          (!Number.isInteger(requestError.code) ||
            requestError.code < 1400 ||
            requestError.code > 1499)

        setUncertain(unconfirmed)

        setError(
          unconfirmed ? { code: 'RULE_CREATE_UNCONFIRMED' } : requestError,
        )
      }
    } finally {
      savingRef.current = false

      if (mountedRef.current) {
        setIsSaving(false)
      }
    }

    if (created && mountedRef.current) {
      setIsOpen(false)
      onCreated?.()
    }
  }

  return {
    values,
    isOpen,
    isSaving,
    uncertain,
    error,
    canCreate: permission.isAllowed,
    permissionError: permission.error,
    isCheckingPermission: permission.isLoading,
    features,
    change,
    submit,

    open() {
      if (permission.isAllowed && !savingRef.current && !uncertain) {
        setValues(initialValues)
        setError(null)
        setIsOpen(true)
      }
    },

    close() {
      if (!savingRef.current) {
        setIsOpen(false)
      }
    },
  }
}
