import { useEffect, useRef, useState } from 'react'
import usePermissionViewModel from './usePermissionViewModel'
import validateFeatureGroup from '../model/validation/validateFeatureGroup'
import createFeatureGroup from '../model/service/createFeatureGroup'
import assignGroupFeatures from '../model/service/assignGroupFeatures'

const initialValues = {
  name: '',
  fullName: '',
}

export default function useFeatureGroupCreateViewModel({
  featuresApi,
  featureGroupsApi,
  permissionsApi,
  features,
  featuresLoading,
  featuresError,
  revision,
  onChanged,
}) {
  const permission = usePermissionViewModel({
    permissionsApi,
    featureName: 'access.feature-groups.create',
  })

  const addPermission = usePermissionViewModel({
    permissionsApi,
    featureName: 'access.feature-groups.add',
  })

  const [isOpen, setIsOpen] = useState(false)
  const [values, setValues] = useState(initialValues)
  const [selectedIds, setSelectedIds] = useState([])
  const [search, setSearch] = useState('')
  const [validationErrors, setValidationErrors] = useState({})
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [stopped, setStopped] = useState(false)
  const [blockedRevision, setBlockedRevision] = useState(null)
  const [outcome, setOutcome] = useState(null)

  const savingRef = useRef(false)
  const stoppedRef = useRef(false)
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

    stoppedRef.current = false
    outcomeRef.current = null

    setValues(initialValues)
    setSelectedIds([])
    setSearch('')
    setValidationErrors({})
    setError(null)
    setNotice(null)
    setStopped(false)
    setOutcome(null)
    setIsOpen(true)
  }

  function close() {
    if (!savingRef.current) {
      setIsOpen(false)
    }
  }

  function change(field, value) {
    if (savingRef.current || stoppedRef.current || needsReview) {
      return
    }

    if (!['name', 'fullName'].includes(field)) return

    setValues((current) => ({ ...current, [field]: value }))
    setValidationErrors({})
    setError(null)
  }

  function toggle(id) {
    if (savingRef.current || stoppedRef.current || !addPermission.isAllowed) {
      return
    }

    if (!features.some((feature) => feature.id === id)) return

    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    )

    setError(null)
  }

  async function run(retry) {
    if (!isOpen || savingRef.current) return
    if (!retry && (stoppedRef.current || needsReview)) return

    const previous = retry ? outcomeRef.current : null

    if (retry && (!previous || previous.complete)) return

    const ids = retry ? previous.remainingFeatureIds : selectedIds

    if (!retry && !permission.isAllowed) {
      setError({ code: 1410 })
      return
    }

    if (ids.length && !addPermission.isAllowed) {
      setError({ code: 'GROUP_ADD_DENIED' })
      return
    }

    if (!retry) {
      const errors = validateFeatureGroup(values)
      setValidationErrors(errors)

      if (Object.keys(errors).length) return

      if (
        ids.length &&
        (featuresLoading ||
          featuresError ||
          ids.some((id) => !features.some((feature) => feature.id === id)))
      ) {
        setError({ code: 'GROUP_OPTIONS_UNAVAILABLE' })
        return
      }
    }

    const selected = retry
      ? previous.features
      : ids.map((id) => {
          const feature = features.find((item) => item.id === id)

          return {
            id,
            name: feature.fullName || feature.name,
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
        const created = await createFeatureGroup({
          featureGroupsApi,
          values,
          signal: controller.signal,
        })

        stoppedRef.current = true

        current = {
          groupId: created.insertId,
          features: selected,
          featureIds: [...ids],
          confirmedFeatureIds: [],
          remainingFeatureIds: [...ids],
          complete: ids.length === 0,
        }

        outcomeRef.current = current

        if (mountedRef.current) {
          setStopped(true)
          setOutcome(current)
        }
      }

      persisted = true

      const assigned = await assignGroupFeatures({
        featuresApi,
        featureGroupsApi,
        groupId: current.groupId,
        featureIds: current.featureIds,
        confirmedFeatureIds: current.confirmedFeatureIds,
        signal: controller.signal,
      })

      const result = {
        ...assigned,
        features: selected,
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
      const unknown = requestError.code === 'FEATURE_GROUP_CREATE_UNCONFIRMED'

      if (unknown) {
        stoppedRef.current = true
      }

      if (mountedRef.current) {
        setError(requestError)

        if (unknown) {
          setStopped(true)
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
      onChanged()
    }
  }

  const query = search.trim().toLowerCase()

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
    canOpen: permission.isAllowed && !isSaving && !needsReview,
    locked: isSaving || stopped || needsReview,

    canSave: permission.isAllowed && !isSaving && !stopped && !needsReview,

    canAdd: addPermission.isAllowed,
    addPermissionLoading: addPermission.isLoading,
    addPermissionError: addPermission.error,
    featuresLoading,
    featuresError,

    items: features.filter((feature) =>
      [feature.name, feature.fullName].some((value) =>
        value.toLowerCase().includes(query),
      ),
    ),

    selectedIds,
    search,
    changeSearch: setSearch,
    toggle,

    canRetry:
      addPermission.isAllowed &&
      Boolean(outcome?.remainingFeatureIds.length) &&
      !isSaving,

    clear() {
      if (!savingRef.current && !stoppedRef.current) {
        setSelectedIds([])
      }
    },

    resume() {
      if (!savingRef.current && outcomeRef.current) {
        setIsOpen(true)
      }
    },

    open,
    close,
    change,
    submit: () => run(false),
    retryAssignments: () => run(true),
  }
}
