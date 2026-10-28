import { useEffect, useRef, useState } from 'react'
import usePermissionViewModel from './usePermissionViewModel'
import validateFeature from '../model/validation/validateFeature'
import createFeature from '../model/service/createFeature'
import assignFeatureGroups from '../model/service/assignFeatureGroups'

const initialValues = {
  name: '',
  fullName: '',
  description: '',
}

export default function useFeatureCreateViewModel({
  featuresApi,
  featureGroupsApi,
  permissionsApi,
  groups,
  groupsLoading,
  groupsError,
  revision,
  onCreated,
}) {
  const permission = usePermissionViewModel({
    permissionsApi,
    featureName: 'access.features.create',
  })

  const groupPermission = usePermissionViewModel({
    permissionsApi,
    featureName: 'access.feature-groups.add',
  })

  const [isOpen, setIsOpen] = useState(false)
  const [values, setValues] = useState(initialValues)
  const [selectedGroupIds, setSelectedGroupIds] = useState([])
  const [groupSearch, setGroupSearch] = useState('')
  const [validationErrors, setValidationErrors] = useState({})
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [terminal, setTerminal] = useState(false)
  const [blockedRevision, setBlockedRevision] = useState(null)
  const [outcome, setOutcome] = useState(null)

  const savingRef = useRef(false)
  const terminalRef = useRef(false)
  const outcomeRef = useRef(null)
  const mountedRef = useRef(false)
  const controllerRef = useRef(null)

  const needsReview = blockedRevision === revision

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
      controllerRef.current?.abort()
    }
  }, [])

  function open() {
    if (!permission.isAllowed || savingRef.current || needsReview) {
      return
    }

    terminalRef.current = false
    outcomeRef.current = null

    setValues(initialValues)
    setSelectedGroupIds([])
    setGroupSearch('')
    setValidationErrors({})
    setError(null)
    setNotice(null)
    setTerminal(false)
    setOutcome(null)
    setIsOpen(true)
  }

  function close() {
    if (!savingRef.current) {
      setIsOpen(false)
    }
  }

  function resume() {
    if (!savingRef.current && outcomeRef.current) {
      setIsOpen(true)
    }
  }

  function change(field, value) {
    if (savingRef.current || terminalRef.current || needsReview) {
      return
    }

    if (!['name', 'fullName', 'description'].includes(field)) {
      return
    }

    setValues((current) => ({ ...current, [field]: value }))
    setValidationErrors({})
    setError(null)
  }

  function toggleGroup(id) {
    if (
      savingRef.current ||
      terminalRef.current ||
      !groupPermission.isAllowed
    ) {
      return
    }

    if (!groups.some((group) => group.id === id)) return

    setSelectedGroupIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    )

    setError(null)
  }

  async function run(retry) {
    if (!isOpen || savingRef.current) return

    if (!retry && (terminalRef.current || needsReview)) {
      return
    }

    const previous = retry ? outcomeRef.current : null
    const ids = retry ? previous?.remainingGroupIds : selectedGroupIds

    if (retry && (!previous || previous.complete)) return

    if (!retry && !permission.isAllowed) {
      setError({ code: 1410 })
      return
    }

    if (ids.length > 0 && !groupPermission.isAllowed) {
      setError({ code: 'FEATURE_GROUP_ASSIGN_DENIED' })
      return
    }

    if (!retry) {
      const nextErrors = validateFeature(values)
      setValidationErrors(nextErrors)

      if (Object.keys(nextErrors).length) return

      if (
        ids.length &&
        (groupsLoading ||
          groupsError ||
          ids.some((id) => !groups.some((group) => group.id === id)))
      ) {
        setError({ code: 'FEATURE_GROUPS_UNAVAILABLE' })
        return
      }
    }

    const chosenGroups = retry
      ? previous.groups
      : ids.map((id) => {
          const group = groups.find((item) => item.id === id)

          return {
            id,
            name: group.fullName || group.name,
          }
        })

    const controller = new AbortController()
    controllerRef.current = controller
    savingRef.current = true

    setIsSaving(true)
    setError(null)

    let persisted = false

    try {
      let current = previous

      if (!retry) {
        const created = await createFeature({
          featuresApi,
          values,
          signal: controller.signal,
        })

        terminalRef.current = true

        current = {
          featureId: created.insertId,
          groups: chosenGroups,
          groupIds: [...ids],
          confirmedGroupIds: [],
          remainingGroupIds: [...ids],
          complete: ids.length === 0,
        }

        outcomeRef.current = current

        if (mountedRef.current) {
          setTerminal(true)
          setOutcome(current)
        }
      }

      persisted = true

      const assigned = await assignFeatureGroups({
        featuresApi,
        featureGroupsApi,
        featureId: current.featureId,
        groupIds: current.groupIds,
        confirmedGroupIds: current.confirmedGroupIds,
        signal: controller.signal,
      })

      const result = {
        ...assigned,
        groups: chosenGroups,
      }

      outcomeRef.current = result

      if (mountedRef.current) {
        setOutcome(result)
        setNotice(result.complete ? 'created' : null)

        if (result.complete) {
          setIsOpen(false)
        }
      }
    } catch (requestError) {
      if (requestError.code === 'FEATURE_CREATE_UNCONFIRMED') {
        terminalRef.current = true
      }

      if (mountedRef.current) {
        setError(requestError)

        if (requestError.code === 'FEATURE_CREATE_UNCONFIRMED') {
          setTerminal(true)
          setBlockedRevision(revision)
          setNotice('unconfirmed')
        }
      }
    } finally {
      savingRef.current = false
      controllerRef.current = null

      if (mountedRef.current) {
        setIsSaving(false)
      }
    }

    if (persisted && mountedRef.current) {
      onCreated()
    }
  }

  const query = groupSearch.trim().toLowerCase()

  return {
    isOpen,
    values,
    validationErrors,
    error,
    notice,
    isSaving,
    outcome,

    canCreate: permission.isAllowed,
    permissionError: permission.error,
    canOpen: !isSaving && !needsReview,
    locked: isSaving || terminal || needsReview,

    canSave:
      permission.isAllowed && isOpen && !isSaving && !terminal && !needsReview,

    canRetry:
      groupPermission.isAllowed &&
      Boolean(outcome?.remainingGroupIds.length) &&
      !isSaving,

    canAssignGroups: groupPermission.isAllowed,
    groupPermissionLoading: groupPermission.isLoading,
    groupPermissionError: groupPermission.error,

    groupsLoading,
    groupsError,

    groups: groups.filter((group) =>
      [group.name, group.fullName].some((value) =>
        (value || '').toLowerCase().includes(query),
      ),
    ),

    selectedGroupIds,
    groupSearch,
    changeGroupSearch: setGroupSearch,
    toggleGroup,

    clearGroups() {
      if (!savingRef.current && !terminalRef.current) {
        setSelectedGroupIds([])
      }
    },

    open,
    close,
    resume,
    change,
    submit: () => run(false),
    retryGroups: () => run(true),
  }
}
