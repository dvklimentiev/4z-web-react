import { useEffect, useRef, useState } from 'react'
import usePermissionViewModel from './usePermissionViewModel'
import validateFeature from '../model/validation/validateFeature'
import updateFeatureDetails from '../model/service/updateFeatureDetails'

export default function useFeatureEditViewModel({
  featuresApi,
  permissionsApi,
  revision,
  onChanged,
}) {
  const permission = usePermissionViewModel({
    permissionsApi,
    featureName: 'access.features.update',
  })

  const [feature, setFeature] = useState(null)
  const [values, setValues] = useState({
    name: '',
    fullName: '',
    description: '',
  })
  const [validationErrors, setValidationErrors] = useState({})
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [terminal, setTerminal] = useState(false)
  const [blockedRevision, setBlockedRevision] = useState(null)

  const savingRef = useRef(false)
  const terminalRef = useRef(false)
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

  function open(item) {
    if (!permission.isAllowed || savingRef.current || needsReview) {
      return
    }

    terminalRef.current = false
    setFeature(item)
    setValues({
      name: item.name,
      fullName: item.fullName,
      description: item.description,
    })
    setValidationErrors({})
    setError(null)
    setNotice(null)
    setTerminal(false)
  }

  function close() {
    if (savingRef.current) return

    terminalRef.current = true
    setFeature(null)
  }

  function change(field, value) {
    if (savingRef.current || terminalRef.current || needsReview) {
      return
    }

    if (!['fullName', 'description'].includes(field)) return

    setValues((current) => ({ ...current, [field]: value }))
    setValidationErrors({})
    setError(null)
  }

  const hasChanges =
    Boolean(feature) &&
    (values.fullName.trim() !== feature.fullName ||
      values.description.trim() !== feature.description)

  async function submit() {
    if (
      !feature ||
      !hasChanges ||
      savingRef.current ||
      terminalRef.current ||
      needsReview
    ) {
      return
    }

    if (!permission.isAllowed) {
      setError({ code: 1410 })
      return
    }

    const nextErrors = validateFeature(values)
    setValidationErrors(nextErrors)
    setError(null)

    if (Object.keys(nextErrors).length) return

    const controller = new AbortController()
    controllerRef.current = controller
    savingRef.current = true
    setIsSaving(true)

    let result

    try {
      result = await updateFeatureDetails({
        featuresApi,
        feature,
        values,
        signal: controller.signal,
      })

      terminalRef.current = true

      if (mountedRef.current) {
        setFeature(null)
        setNotice(
          result.confirmed
            ? 'saved'
            : result.conflict
              ? 'conflict'
              : result.error?.code === 1410
                ? 'denied'
                : 'notApplied',
        )
      }
    } catch (requestError) {
      if (requestError.code === 'FEATURE_UPDATE_UNCONFIRMED') {
        terminalRef.current = true
      }

      if (mountedRef.current) {
        setError(requestError)

        if (requestError.code === 'FEATURE_UPDATE_UNCONFIRMED') {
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

    if (result && mountedRef.current) {
      onChanged()
    }
  }

  return {
    isOpen: Boolean(feature),
    values,
    validationErrors,
    error,
    notice,
    isSaving,
    canUpdate: permission.isAllowed,
    permissionError: permission.error,
    canOpen: permission.isAllowed && !isSaving && !needsReview,
    locked: isSaving || terminal || needsReview,
    canSave:
      permission.isAllowed &&
      hasChanges &&
      !isSaving &&
      !terminal &&
      !needsReview,
    open,
    close,
    change,
    submit,
  }
}
