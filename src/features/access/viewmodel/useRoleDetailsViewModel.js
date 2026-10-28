import { useEffect, useState } from 'react'
import useAccessDirectories from './useAccessDirectories'

export default function useRoleDetailsViewModel({ rolesApi, roleId }) {
  const directories = useAccessDirectories()
  const [activeTab, setActiveTab] = useState('information')
  const [revision, setRevision] = useState(0)

  const [result, setResult] = useState({
    api: null,
    key: null,
    role: null,
    error: null,
  })

  const isValidRoleId = Number.isSafeInteger(roleId) && roleId > 0
  const requestKey = JSON.stringify([roleId, revision])

  useEffect(() => {
    if (!isValidRoleId) return

    let active = true

    rolesApi.get(roleId).then(
      (role) => {
        if (!active) return

        setResult({
          api: rolesApi,
          key: requestKey,
          role,
          error: null,
        })
      },
      (error) => {
        if (!active) return

        setResult({
          api: rolesApi,
          key: requestKey,
          role: null,
          error,
        })
      },
    )

    return () => {
      active = false
    }
  }, [rolesApi, roleId, isValidRoleId, requestKey])

  const isCurrent = result.api === rolesApi && result.key === requestKey

  const role = isValidRoleId && isCurrent ? result.role : null
  const isLoading = isValidRoleId && !isCurrent

  const error = !isValidRoleId
    ? { code: 'INVALID_ROLE_ID' }
    : isCurrent
      ? result.error
      : null

  function acceptRole(updatedRole) {
    if (updatedRole.id !== roleId) return

    setResult((current) =>
      current.api === rolesApi && current.key === requestKey
        ? { ...current, role: updatedRole, error: null }
        : current,
    )

    return Promise.allSettled([directories.reload('roles')])
  }

  function changeTab(tab) {
    if (tab === 'information' || tab === 'settings') {
      setActiveTab(tab)
    }
  }

  function reload() {
    setRevision((current) => current + 1)
    return Promise.allSettled([directories.reload('roles')])
  }

  return {
    role,
    isLoading,
    error,
    isValidRoleId,
    activeTab,
    changeTab,
    reload,
    acceptRole,
  }
}
