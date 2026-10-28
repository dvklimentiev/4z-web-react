import { useState } from 'react'

function selectionKey(ids) {
  return JSON.stringify(
    [...new Set(ids)].sort((first, second) => first - second),
  )
}

export default function useRolePickerViewModel({
  options,
  contextKey,
  disabled = false,
  onConfirm,
}) {
  const [snapshot, setSnapshot] = useState(null)
  const [search, setSearch] = useState('')

  const currentIds = options
    .filter((role) => role.selected)
    .map((role) => role.id)

  const currentKey = selectionKey(currentIds)
  const selectedIds = snapshot?.ids ?? currentIds
  const selectedSet = new Set(selectedIds)
  const currentSet = new Set(currentIds)
  const byId = new Map(options.map((role) => [role.id, role]))

  const isOpen = snapshot !== null

  const isStale = Boolean(
    snapshot &&
    (snapshot.contextKey !== contextKey || snapshot.baselineKey !== currentKey),
  )

  const changedIds = [...new Set([...currentIds, ...selectedIds])].filter(
    (id) => currentSet.has(id) !== selectedSet.has(id),
  )

  const isSelectionValid =
    selectedIds.every((id) => byId.has(id)) &&
    changedIds.every((id) => byId.get(id)?.canToggle === true)

  const canOpen =
    typeof contextKey === 'string' &&
    contextKey.length > 0 &&
    !disabled &&
    !isOpen &&
    options.some((role) => role.canToggle === true)

  const canConfirm =
    isOpen &&
    !disabled &&
    !isStale &&
    isSelectionValid &&
    typeof onConfirm === 'function'

  const rows = options.map((role) => ({
    ...role,
    selected: selectedSet.has(role.id),
    canToggle: isOpen && !disabled && !isStale && role.canToggle === true,
  }))

  const query = search.trim().toLowerCase()

  function open() {
    if (!canOpen) return false

    setSearch('')
    setSnapshot({
      contextKey,
      baselineKey: currentKey,
      ids: [...new Set(currentIds)],
    })

    return true
  }

  function close() {
    setSnapshot(null)
    setSearch('')
  }

  function toggleRole(roleId) {
    if (!rows.find((role) => role.id === roleId)?.canToggle) {
      return
    }

    setSnapshot((current) => {
      if (!current) return current

      return {
        ...current,
        ids: current.ids.includes(roleId)
          ? current.ids.filter((id) => id !== roleId)
          : [...current.ids, roleId],
      }
    })
  }

  function confirm() {
    if (!canConfirm) return false
    if (onConfirm([...selectedIds]) === false) return false

    close()
    return true
  }

  return {
    isOpen,
    search,
    canOpen,
    canConfirm,
    isStale,
    isSelectionValid,

    items: rows.filter((role) =>
      [role.id, role.name, role.description].some((value) =>
        String(value ?? '')
          .toLowerCase()
          .includes(query),
      ),
    ),

    selectedRoles: rows.filter((role) => role.selected),
    selectedIds: [...selectedIds],
    selectedCount: selectedSet.size,

    changeSearch(value) {
      if (isOpen && typeof value === 'string') {
        setSearch(value)
      }
    },

    open,
    close,
    toggleRole,
    confirm,
  }
}
