import { useEffect, useRef, useState } from 'react'
import usePermissionViewModel from './usePermissionViewModel'
import RuleJSONEncoder from '../model/coder/RuleJSONEncoder'
import createRule from '../model/service/createRule'

const initialValues = {
  targetType: 'feature',
  subjectType: 'role',
  targetId: '',
  subjectId: '',
  level: 'allow',
  priority: '0',
}

export default function useRuleCreateViewModel({
  rulesApi,
  rolesApi,
  permissionsApi,
  featuresViewModel,
  rolesQuery,
  usersQuery,
  revision,
  listLoading,
  listError,
  enabled,
  isUnfiltered,
  onCreated,
}) {
  const permission = usePermissionViewModel({
    permissionsApi,
    featureName: 'access.rules.create',
  })

  const [isOpen, setIsOpen] = useState(false)
  const [values, setValues] = useState({ ...initialValues })
  const [isSaving, setIsSaving] = useState(false)
  const [terminal, setTerminal] = useState(false)
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)
  const [blockedRevision, setBlockedRevision] = useState(null)

  const savingRef = useRef(false)
  const terminalRef = useRef(true)
  const mountedRef = useRef(false)
  const controllerRef = useRef(null)
  const revisionRef = useRef(revision)

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
      controllerRef.current?.abort()
    }
  }, [])

  useEffect(() => {
    revisionRef.current = revision
  }, [revision])

  const targets =
    values.targetType === 'feature'
      ? featuresViewModel.allFeatures
      : featuresViewModel.groups

  const subjects =
    values.subjectType === 'role' ? rolesQuery.items : usersQuery.items

  const subjectQuery = values.subjectType === 'role' ? rolesQuery : usersQuery

  const optionsLoading =
    subjectQuery.isLoading ||
    (values.targetType === 'feature'
      ? featuresViewModel.isLoading
      : featuresViewModel.groupsLoading)

  const optionsError =
    subjectQuery.error ||
    (values.targetType === 'feature'
      ? featuresViewModel.error
      : featuresViewModel.groupsError)

  const needsReview =
    blockedRevision !== null &&
    (revision <= blockedRevision ||
      !isUnfiltered ||
      !enabled ||
      listLoading ||
      Boolean(listError))

  const locked = isSaving || terminal || needsReview

  const canOpen =
    permission.isAllowed &&
    enabled &&
    !isOpen &&
    !isSaving &&
    !listLoading &&
    !listError &&
    !needsReview

  function open() {
    if (!canOpen || savingRef.current) return

    terminalRef.current = false
    setTerminal(false)
    setBlockedRevision(null)
    setValues({ ...initialValues })
    setError(null)
    setNotice(null)
    setIsOpen(true)
  }

  function close() {
    if (savingRef.current) return

    terminalRef.current = true
    setIsOpen(false)
  }

  function change(field, value) {
    if (savingRef.current || terminalRef.current || needsReview) return

    if (!Object.hasOwn(initialValues, field) || typeof value !== 'string')
      return

    if (field === 'targetType' && !['feature', 'group'].includes(value)) return

    if (field === 'subjectType' && !['role', 'user'].includes(value)) return

    setValues((current) => ({
      ...current,
      [field]: value,
      ...(field === 'targetType' ? { targetId: '' } : {}),
      ...(field === 'subjectType' ? { subjectId: '' } : {}),
    }))

    setError(null)
  }

  async function submit() {
    if (
      !isOpen ||
      !enabled ||
      savingRef.current ||
      terminalRef.current ||
      needsReview
    )
      return

    if (!permission.isAllowed) {
      setError({ code: 1410 })
      return
    }

    if (optionsLoading || optionsError) {
      setError({ code: 'RULE_OPTIONS_UNAVAILABLE' })
      return
    }

    const target = targets.find((item) => item.id === Number(values.targetId))

    const subject = subjects.find(
      (item) => item.id === Number(values.subjectId),
    )

    let request

    try {
      if (!target || !subject || !values.priority.trim()) {
        throw new Error()
      }

      request = RuleJSONEncoder.default({
        featureName: values.targetType === 'feature' ? target.name : null,
        featureGroupName: values.targetType === 'group' ? target.name : null,
        roleName: values.subjectType === 'role' ? subject.name : null,
        userId: values.subjectType === 'user' ? subject.id : null,
        level: values.level,
        priority: Number(values.priority),
      })
    } catch {
      setError({ code: 'RULE_VALUES_INVALID' })
      return
    }

    const controller = new AbortController()
    controllerRef.current = controller
    savingRef.current = true

    setIsSaving(true)
    setError(null)

    try {
      const result = await createRule({
        rulesApi,
        rolesApi,
        featuresApi: featuresViewModel.featuresApi,
        featureGroupsApi: featuresViewModel.featureGroupsApi,
        targetType: values.targetType,
        subjectType: values.subjectType,
        target,
        subject,
        level: request.level,
        priority: request.priority,
        signal: controller.signal,
      })

      terminalRef.current = true

      if (!mountedRef.current) return

      setTerminal(true)
      setNotice({
        key: result.confirmed ? 'created' : 'unverified',
        id: result.insertId,
      })

      if (result.confirmed) setIsOpen(false)

      onCreated()
      permission.reload()
    } catch (cause) {
      if (!mountedRef.current) return

      setError(cause)

      if (cause.code === 'RULE_CREATE_UNCONFIRMED') {
        terminalRef.current = true
        setTerminal(true)
        setBlockedRevision(revisionRef.current)
        setNotice({ key: 'unconfirmed' })
      }
    } finally {
      savingRef.current = false
      controllerRef.current = null

      if (mountedRef.current) setIsSaving(false)
    }
  }

  return {
    isOpen,
    values,
    isSaving,
    error,
    locked,
    targets,
    featuresApi: featuresViewModel.featuresApi,
    subjects,
    optionsLoading,
    optionsError,
    canCreate: permission.isAllowed,
    permissionError: permission.error,
    canOpen,

    canSave:
      isOpen &&
      enabled &&
      permission.isAllowed &&
      !locked &&
      !optionsLoading &&
      !optionsError,

    notice:
      notice?.key === 'unconfirmed' && !needsReview
        ? { key: 'reviewed' }
        : notice,

    open,
    close,
    change,
    submit,
    reloadPermission: permission.reload,
  }
}
