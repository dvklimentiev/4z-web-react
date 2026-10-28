import { useState } from 'react'
import usePermissionViewModel from './usePermissionViewModel'
import useRoleFormViewModel from './useRoleFormViewModel'
import useAccessDirectoryViewModel from './useAccessDirectoryViewModel'

export default function useRolesViewModel({
  rolesApi,
  rulesApi,
  featuresViewModel,
  permissionsApi,
}) {
  const createPermission = usePermissionViewModel({
    permissionsApi,
    featureName: 'access.roles.create',
  })

  const directory = useAccessDirectoryViewModel('roles')

  const [searchInput, setSearchInput] = useState('')
  const [filter, setFilter] = useState({
    search: '',
    page: 0,
  })
  const [selectedRoleId, setSelectedRoleId] = useState(null)
  const [isCreateOpen, setIsCreateOpen] = useState(false)

  const { search, page } = filter
  const query = search.toLowerCase()

  const roles = directory.items.filter((role) =>
    role.name.toLowerCase().includes(query),
  )

  const isLoading = directory.isLoading
  const error = directory.error

  const groupsByScope = new Map()

  for (const role of roles) {
    const id = role.unit === null ? 'system' : `unit:${role.unit}`

    if (!groupsByScope.has(id)) {
      groupsByScope.set(id, {
        id,
        unit: role.unit,
        roles: [],
      })
    }

    groupsByScope.get(id).roles.push(role)
  }

  const roleGroups = [...groupsByScope.values()].sort(
    (first, second) => (first.unit ?? -1) - (second.unit ?? -1),
  )

  const selectedRole = roles.find((role) => role.id === selectedRoleId) ?? null

  const roleForm = useRoleFormViewModel({
    rolesApi,
    rulesApi,
    featuresViewModel,
    permissionsApi,
    canCreate: createPermission.isAllowed,
    onCreated: handleRoleCreated,
    onPersisted: handleRolePersisted,
    onCancel: closeCreateForm,
  })

  function openCreateForm() {
    if (!createPermission.isAllowed) return
    if (!roleForm.reset()) return

    setIsCreateOpen(true)
  }

  function closeCreateForm() {
    setIsCreateOpen(false)
  }

  function handleRoleCreated() {
    setIsCreateOpen(false)
    return handleRolePersisted()
  }

  function handleRolePersisted() {
    setSearchInput('')
    setFilter({ search: '', page: 0 })
    setSelectedRoleId(null)

    return Promise.allSettled([directory.reload()])
  }

  function changeSearch(value) {
    setSearchInput(value)
  }

  function applySearch() {
    setFilter({
      search: searchInput.trim(),
      page: 0,
    })
    setSelectedRoleId(null)
  }

  function changePage(nextPage) {
    if (!Number.isInteger(nextPage) || nextPage < 0) return

    setFilter((current) => ({ ...current, page: nextPage }))
    setSelectedRoleId(null)
  }

  function selectRole(roleId) {
    setSelectedRoleId(roleId)
  }

  function closeRoleDetails() {
    setSelectedRoleId(null)
  }

  function reload() {
    createPermission.reload()
    return Promise.allSettled([directory.reload()])
  }

  return {
    roles,
    roleGroups,
    searchInput,
    search,
    page,
    isLoading,
    error,
    selectedRole,
    changeSearch,
    applySearch,
    changePage,
    selectRole,
    reload,
    createPermission,
    isCreateOpen,
    openCreateForm,
    roleForm,
    closeRoleDetails,
  }
}
