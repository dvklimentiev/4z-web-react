import { useEffect, useMemo, useState } from 'react'
import useAccessDirectoryViewModel from './useAccessDirectoryViewModel'

export default function useRoleUsersViewModel({ roleId, rolesApi }) {
  const directory = useAccessDirectoryViewModel('users')
  const [search, setSearch] = useState('')
  const [revision, setRevision] = useState(0)
  const [result, setResult] = useState(null)

  const requestKey = JSON.stringify([roleId, revision])

  useEffect(() => {
    const controller = new AbortController()

    rolesApi.users(roleId).then(
      (ids) => {
        if (controller.signal.aborted) return

        setResult({
          rolesApi,
          requestKey,
          ids,
          error: null,
        })
      },
      (error) => {
        if (controller.signal.aborted) return

        setResult({
          rolesApi,
          requestKey,
          ids: [],
          error,
        })
      },
    )

    return () => controller.abort()
  }, [roleId, rolesApi, requestKey])

  const isCurrent =
    result?.rolesApi === rolesApi && result?.requestKey === requestKey

  const ids = isCurrent ? result.ids : []

  const byId = useMemo(
    () => new Map(directory.items.map((user) => [user.id, user])),
    [directory.items],
  )

  const rows = ids.map((id) => {
    const user = byId.get(id)

    return {
      id,
      name: user?.name || '',
      email: user?.email || '',
      hasDetails: Boolean(user),
    }
  })

  const query = search.trim().toLowerCase()

  function reload() {
    setRevision((current) => current + 1)
    return Promise.allSettled([directory.reload()])
  }

  return {
    search,
    changeSearch: setSearch,

    rows: rows.filter((user) =>
      [user.id, user.name, user.email].some((value) =>
        String(value).toLowerCase().includes(query),
      ),
    ),

    total: rows.length,

    isLoading: !isCurrent || (ids.length > 0 && directory.isLoading),

    error: isCurrent ? result.error : null,

    directoryError: isCurrent && ids.length > 0 ? directory.error : null,

    reload,
  }
}
