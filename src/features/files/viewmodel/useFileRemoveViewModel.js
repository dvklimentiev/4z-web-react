import { useEffect, useRef, useState } from 'react'

export default function useFileRemoveViewModel({
  filesApi,
  canRemove,
  onPersisted,
}) {
  const [file, setFile] = useState(null)
  const [error, setError] = useState(null)
  const [isRemoving, setIsRemoving] = useState(false)
  const [blocked, setBlocked] = useState(false)

  const busyRef = useRef(false)
  const mountedRef = useRef(false)

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
    }
  }, [])

  function open(target) {
    if (!target || !canRemove || busyRef.current) return

    setFile(target)
    setError(null)
    setBlocked(false)
  }

  function cancel() {
    if (!busyRef.current) setFile(null)
  }

  async function confirm() {
    if (!file || !canRemove || busyRef.current || blocked) return

    busyRef.current = true
    setIsRemoving(true)
    setError(null)

    try {
      await filesApi.remove(file.code)

      if (mountedRef.current) {
        setFile(null)
        onPersisted?.()
      }
    } catch (requestError) {
      if (!mountedRef.current) return

      setError(requestError)

      const uncertain = [
        'FILES_REQUEST_TIMEOUT',
        'FILE_DELETE_UNCONFIRMED',
      ].includes(requestError.code)

      if (uncertain) {
        setBlocked(true)
        onPersisted?.()
      }
    } finally {
      busyRef.current = false

      if (mountedRef.current) setIsRemoving(false)
    }
  }

  return {
    file,
    error,
    isRemoving,
    blocked,
    open,
    cancel,
    confirm,
  }
}
