import { useEffect, useState } from 'react'

export default function usePermissionViewModel({
  permissionsApi,
  featureName,
}) {
  const [revision, setRevision] = useState(0)

  const [result, setResult] = useState({
    api: null,
    featureName: null,
    revision: null,
    permission: null,
    error: null,
  })

  useEffect(() => {
    let active = true

    permissionsApi.check(featureName).then(
      (permission) => {
        if (!active) return

        setResult({
          api: permissionsApi,
          featureName,
          revision,
          permission,
          error: null,
        })
      },
      (error) => {
        if (!active) return

        setResult({
          api: permissionsApi,
          featureName,
          revision,
          permission: null,
          error,
        })
      },
    )

    return () => {
      active = false
    }
  }, [permissionsApi, featureName, revision])

  const isCurrent =
    result.api === permissionsApi &&
    result.featureName === featureName &&
    result.revision === revision

  const permission = isCurrent ? result.permission : null
  const error = isCurrent ? result.error : null
  const isLoading = !isCurrent

  const isAllowed = !isLoading && error === null && permission?.result === 1

  function reload() {
    setRevision((current) => current + 1)
  }

  return {
    permission,
    isAllowed,
    isLoading,
    error,
    reload,
  }
}
