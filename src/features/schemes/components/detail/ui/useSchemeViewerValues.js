import { useEffect, useRef } from 'react'

const REFRESH_INTERVAL = 1000

function publishValues(viewerModel, values, onRows) {
  const rows = viewerModel.createValueRows(values)

  if (rows.length) {
    onRows(rows)
  }
}

export default function useSchemeViewerValues({
  viewerModel,
  getCurrentValues,
  subscribeCurrentValues,
  onRows,
  onError,
}) {
  const callbacksRef = useRef({
    getCurrentValues,
    subscribeCurrentValues,
    onRows,
    onError,
  })

  useEffect(() => {
    callbacksRef.current = {
      getCurrentValues,
      subscribeCurrentValues,
      onRows,
      onError,
    }
  }, [getCurrentValues, subscribeCurrentValues, onRows, onError])

  useEffect(() => {
    let unsubscribe

    try {
      unsubscribe = callbacksRef.current.subscribeCurrentValues((event) => {
        const values = Array.isArray(event?.data) ? event.data : []

        publishValues(viewerModel, values, callbacksRef.current.onRows)
      })
    } catch (error) {
      callbacksRef.current.onError?.(error)
    }

    return () => {
      if (typeof unsubscribe === 'function') {
        unsubscribe()
      }
    }
  }, [viewerModel])

  useEffect(() => {
    const parameterIds = viewerModel.getParameterIds()

    if (!parameterIds.length) {
      return
    }

    let isCancelled = false
    let timerId

    async function refreshValues() {
      try {
        const values = await callbacksRef.current.getCurrentValues(parameterIds)

        if (!isCancelled) {
          publishValues(viewerModel, values, callbacksRef.current.onRows)
        }
      } catch (error) {
        if (!isCancelled) {
          callbacksRef.current.onError?.(error)
        }
      } finally {
        if (!isCancelled) {
          timerId = window.setTimeout(refreshValues, REFRESH_INTERVAL)
        }
      }
    }

    refreshValues()

    return () => {
      isCancelled = true
      window.clearTimeout(timerId)
    }
  }, [viewerModel])
}
