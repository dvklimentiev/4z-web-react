import { useEffect, useState } from 'react'

export default function useAccessListQuery({
  api,
  filter = {},
  revision = 0,
  enabled = true,
}) {
  const [result, setResult] = useState(null)

  const filterKey = JSON.stringify(filter)
  const requestKey = JSON.stringify([filterKey, revision])

  useEffect(() => {
    if (!enabled) return

    const controller = new AbortController()

    api
      .findAll(JSON.parse(filterKey), {
        signal: controller.signal,
      })
      .then(
        (items) => {
          if (controller.signal.aborted) return

          setResult({
            api,
            key: requestKey,
            signal: controller.signal,
            items,
            error: null,
          })
        },
        (error) => {
          if (controller.signal.aborted) return

          setResult({
            api,
            key: requestKey,
            signal: controller.signal,
            items: [],
            error,
          })
        },
      )

    return () => controller.abort()
  }, [api, enabled, filterKey, requestKey])

  const isCurrent = Boolean(
    enabled &&
    result &&
    result.api === api &&
    result.key === requestKey &&
    !result.signal.aborted,
  )

  return {
    items: isCurrent ? result.items : [],
    error: isCurrent ? result.error : null,
    isLoading: enabled && !isCurrent,
  }
}
