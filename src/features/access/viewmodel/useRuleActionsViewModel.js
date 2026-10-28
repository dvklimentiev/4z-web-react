import { useEffect, useRef, useState } from 'react'
import usePermissionViewModel from './usePermissionViewModel'
import RuleUpdateJSONEncoder from '../model/coder/RuleUpdateJSONEncoder'
import changeRule from '../model/service/changeRule'

export default function useRuleActionsViewModel({
  rulesApi,
  permissionsApi,
  revision,
  listLoading,
  listError,
  enabled,
  onChanged,
}) {
  const update = usePermissionViewModel({
    permissionsApi,
    featureName: 'access.rules.update',
  })

  const remove = usePermissionViewModel({
    permissionsApi,
    featureName: 'access.rules.remove',
  })

  const [selection, setSelection] = useState(null)
  const [values, setValues] = useState({
    level: 'allow',
    priority: '0',
  })
  const [isSaving, setIsSaving] = useState(false)
  const [terminal, setTerminal] = useState(false)
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)
  const [blockedRevision, setBlockedRevision] = useState(null)

  const revisionRef = useRef(revision)
  const savingRef = useRef(false)
  const terminalRef = useRef(false)
  const mountedRef = useRef(false)
  const controllerRef = useRef(null)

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

  const needsReload =
    blockedRevision !== null &&
    (revision <= blockedRevision ||
      !enabled ||
      listLoading ||
      Boolean(listError))

  const canOpen =
    enabled && !listLoading && !listError && !isSaving && !needsReload

  const locked = isSaving || terminal || needsReload

  const hasChanges =
    Boolean(selection) &&
    (values.level !== selection.rule.level ||
      !values.priority.trim() ||
      Number(values.priority) !== selection.rule.priority)

  function reloadPermissions() {
    update.reload()
    remove.reload()
  }

  function open(mode, rule) {
    if (!['edit', 'remove'].includes(mode)) return

    const allowed = mode === 'edit' ? update.isAllowed : remove.isAllowed

    if (!allowed || !canOpen || savingRef.current) return

    terminalRef.current = false
    setTerminal(false)
    setSelection({ mode, rule })
    setValues({
      level: rule.level,
      priority: String(rule.priority),
    })
    setError(null)
    setNotice(null)
  }

  function close() {
    if (savingRef.current) return

    terminalRef.current = true
    setSelection(null)
  }

  function change(field, value) {
    if (savingRef.current || terminalRef.current || needsReload) return

    if (!['level', 'priority'].includes(field) || typeof value !== 'string')
      return

    setValues((current) => ({ ...current, [field]: value }))
    setError(null)
  }

  async function submit() {
    if (
      !selection ||
      !enabled ||
      savingRef.current ||
      terminalRef.current ||
      needsReload
    )
      return

    const allowed =
      selection.mode === 'edit' ? update.isAllowed : remove.isAllowed

    if (!allowed) {
      setError({ code: 1410 })
      return
    }

    if (selection.mode === 'edit' && !hasChanges) return

    let request

    try {
      if (selection.mode === 'edit') {
        if (!values.priority.trim()) throw new Error()

        request = RuleUpdateJSONEncoder.default({
          id: selection.rule.id,
          level: values.level,
          priority: Number(values.priority),
        })
      }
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
      const result = await changeRule({
        rulesApi,
        ...selection,
        values: request,
        signal: controller.signal,
      })

      terminalRef.current = true

      if (!mountedRef.current) return

      setSelection(null)

      setNotice(
        result.confirmed
          ? selection.mode === 'edit'
            ? 'saved'
            : 'removed'
          : result.conflict
            ? 'conflict'
            : result.error?.code === 1410
              ? 'denied'
              : 'notApplied',
      )

      onChanged()
      reloadPermissions()
    } catch (cause) {
      if (!mountedRef.current) return

      setError(cause)

      if (cause.code === 'RULE_MUTATION_UNCONFIRMED') {
        terminalRef.current = true
        setTerminal(true)
        setBlockedRevision(revisionRef.current)
        setNotice('unconfirmed')
      }
    } finally {
      savingRef.current = false
      controllerRef.current = null

      if (mountedRef.current) setIsSaving(false)
    }
  }

  const selectedAllowed =
    selection?.mode === 'edit' ? update.isAllowed : remove.isAllowed

  return {
    selection,
    values,
    error,
    isSaving,
    locked,
    needsReload,
    canOpen,
    canUpdate: update.isAllowed,
    canRemove: remove.isAllowed,
    hasActions: update.isAllowed || remove.isAllowed,
    permissionError: update.error || remove.error,

    notice: notice === 'unconfirmed' && !needsReload ? 'reloaded' : notice,

    canSubmit:
      Boolean(selection) &&
      selectedAllowed &&
      !locked &&
      (selection.mode === 'remove' || hasChanges),

    open,
    close,
    change,
    submit,
    reloadPermissions,
  }
}
