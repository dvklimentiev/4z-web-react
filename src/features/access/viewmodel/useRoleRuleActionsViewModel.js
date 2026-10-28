import { useEffect, useRef, useState } from 'react'
import usePermissionViewModel from './usePermissionViewModel'
import RuleUpdateJSONEncoder from '../model/coder/RuleUpdateJSONEncoder'
import changeRoleRule from '../model/service/changeRoleRule'

export default function useRoleRuleActionsViewModel({
  roleId,
  rulesApi,
  permissionsApi,
  onRulesChanged,
}) {
  const updatePermission = usePermissionViewModel({
    permissionsApi,
    featureName: 'access.rules.update',
  })

  const removePermission = usePermissionViewModel({
    permissionsApi,
    featureName: 'access.rules.remove',
  })

  const [selection, setSelection] = useState(null)
  const [values, setValues] = useState({
    level: 'allow',
    priority: '0',
  })
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)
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

  function open(mode, rule) {
    const allowed =
      mode === 'edit' ? updatePermission.isAllowed : removePermission.isAllowed

    if (!allowed || savingRef.current || needsReload || rule.role !== roleId) {
      return
    }

    setSelection({ mode, rule })
    setValues({
      level: rule.level,
      priority: String(rule.priority),
    })
    setError(null)
    setNotice(null)
  }

  function close() {
    if (!savingRef.current) {
      setSelection(null)
    }
  }

  function change(name, value) {
    if (savingRef.current || needsReload) return

    setValues((current) => ({ ...current, [name]: value }))
    setError(null)
  }

  async function submit() {
    if (!selection || savingRef.current || needsReload) return

    const allowed =
      selection.mode === 'edit'
        ? updatePermission.isAllowed
        : removePermission.isAllowed

    if (!allowed) {
      setError({ code: 1410 })
      return
    }

    let nextValues

    try {
      if (selection.mode === 'edit') {
        if (!values.priority.trim()) {
          throw new Error('Укажите приоритет')
        }

        nextValues = RuleUpdateJSONEncoder.default({
          id: selection.rule.id,
          level: values.level,
          priority: Number(values.priority),
        })
      }
    } catch (validationError) {
      setError(validationError)
      return
    }

    const controller = new AbortController()
    controllerRef.current = controller
    savingRef.current = true

    setIsSaving(true)
    setError(null)

    try {
      const result = await changeRoleRule({
        rulesApi,
        roleId,
        ...selection,
        values: nextValues,
        signal: controller.signal,
      })

      if (!mountedRef.current) return

      onRulesChanged(result.rules)
      setSelection(null)

      setNotice({
        kind: result.confirmed ? 'success' : 'error',
        key: result.confirmed
          ? selection.mode === 'edit'
            ? 'saved'
            : 'removed'
          : result.conflict
            ? 'conflict'
            : 'notApplied',
      })
    } catch (requestError) {
      if (mountedRef.current) {
        setError(requestError)

        if (requestError.code === 'RULE_MUTATION_UNCONFIRMED') {
          setNeedsReload(true)
          setNotice({ kind: 'error', key: 'unconfirmed' })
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

  return {
    selection,
    values,
    isSaving,
    error,
    notice,
    needsReload,
    canUpdate: updatePermission.isAllowed,
    canRemove: removePermission.isAllowed,
    permissionError: updatePermission.error || removePermission.error,
    open,
    close,
    change,
    submit,
  }
}
