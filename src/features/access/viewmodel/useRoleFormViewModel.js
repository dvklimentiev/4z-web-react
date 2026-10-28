import { useEffect, useRef, useState } from 'react'
import validateRole from '../model/validation/validateRole'
import createRoleWithRules from '../model/service/createRoleWithRules'
import usePermissionViewModel from './usePermissionViewModel'

const initialValues = {
  name: '',
  description: '',
}

export default function useRoleFormViewModel({
  rolesApi,
  rulesApi,
  featuresViewModel,
  permissionsApi,
  canCreate = false,
  onCreated,
  onPersisted,
  onCancel,
}) {
  const rulePermission = usePermissionViewModel({
    permissionsApi,
    featureName: 'access.rules.create',
  })

  const [values, setValues] = useState(initialValues)
  const [validationErrors, setValidationErrors] = useState({})
  const [error, setError] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [search, setSearch] = useState('')
  const [rules, setRules] = useState([])
  const [outcome, setOutcome] = useState(null)
  const [blocked, setBlocked] = useState(false)

  const savingRef = useRef(false)
  const finishedRef = useRef(false)
  const mountedRef = useRef(false)

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
    }
  }, [])

  const features = featuresViewModel.allFeatures

  const optionsLoading = featuresViewModel.isLoading || rulePermission.isLoading

  const optionsError = featuresViewModel.error || rulePermission.error

  const canCreateRules =
    !optionsLoading && !optionsError && rulePermission.isAllowed

  const locked = isSaving || blocked || Boolean(outcome)

  function changeField(name, value) {
    if (savingRef.current || finishedRef.current) return

    setValues((previous) => ({ ...previous, [name]: value }))
    setValidationErrors({})
    setError(null)
  }

  function changeRule(feature, level) {
    if (savingRef.current || finishedRef.current || !canCreateRules) {
      return
    }

    setRules((previous) => {
      const next = previous.filter((rule) => rule.featureId !== feature.id)

      return level === 'none'
        ? next
        : [
            ...next,
            {
              featureId: feature.id,
              featureName: feature.name,
              level,
            },
          ]
    })

    setError(null)
  }

  async function submit() {
    if (savingRef.current || finishedRef.current || optionsLoading) {
      return
    }

    if (!canCreate) {
      setError({ code: 1410 })
      return
    }

    const nextErrors = validateRole(values)
    setValidationErrors(nextErrors)
    setError(null)

    if (Object.keys(nextErrors).length) return

    const invalidSelection = rules.some(
      (rule) =>
        !features.some(
          (feature) =>
            feature.id === rule.featureId && feature.name === rule.featureName,
        ),
    )

    if (rules.length && (!canCreateRules || invalidSelection)) {
      setError({ code: 'ROLE_RULES_UNAVAILABLE' })
      return
    }

    savingRef.current = true
    setIsSaving(true)

    let created

    try {
      created = await createRoleWithRules({
        rolesApi,
        rulesApi,
        values,
        rules,
        canCreateRules,
      })

      finishedRef.current = true
    } catch (requestError) {
      if (requestError.code === 'ROLE_CREATE_UNCONFIRMED') {
        finishedRef.current = true
      }

      if (mountedRef.current) {
        setError(requestError)

        if (requestError.code === 'ROLE_CREATE_UNCONFIRMED') {
          setBlocked(true)
          onPersisted?.()
        }
      }
    } finally {
      savingRef.current = false

      if (mountedRef.current) {
        setIsSaving(false)
      }
    }

    if (!created || !mountedRef.current) return

    if (created.complete) {
      onCreated?.(created)
    } else {
      setOutcome(created)
      onPersisted?.()
    }
  }

  function reloadOptions() {
    if (savingRef.current || finishedRef.current) return

    featuresViewModel.reload()
    rulePermission.reload()
  }

  return {
    values,
    validationErrors,
    error,
    isSaving,
    canCreate,
    locked,
    outcome,
    blocked,
    search,
    optionsLoading,
    optionsError,
    canCreateRules,

    selectedCount: rules.length,

    permissionRows: features
      .filter((feature) =>
        `${feature.name} ${feature.fullName}`
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
      )
      .map((feature) => ({
        ...feature,
        level:
          rules.find((rule) => rule.featureId === feature.id)?.level || 'none',
      })),

    changeName: (value) => changeField('name', value),
    changeDescription: (value) => changeField('description', value),
    changeSearch: setSearch,
    changeRule,
    reloadOptions,
    submit,

    clearRules() {
      if (!savingRef.current && !finishedRef.current) {
        setRules([])
      }
    },

    cancel() {
      if (!savingRef.current) onCancel?.()
    },

    reset() {
      if (savingRef.current) return false

      finishedRef.current = false
      setValues(initialValues)
      setValidationErrors({})
      setError(null)
      setRules([])
      setSearch('')
      setOutcome(null)
      setBlocked(false)

      rulePermission.reload()
      return true
    },
  }
}
