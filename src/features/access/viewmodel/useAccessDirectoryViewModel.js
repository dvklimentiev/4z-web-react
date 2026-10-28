import { useCallback, useSyncExternalStore } from 'react'
import useAccessDirectories from './useAccessDirectories'

export default function useAccessDirectoryViewModel(name) {
  const cache = useAccessDirectories()

  const subscribe = useCallback(
    (listener) => cache.subscribe(listener),
    [cache],
  )

  const getSnapshot = useCallback(() => cache.getSnapshot(name), [cache, name])

  const snapshot = useSyncExternalStore(subscribe, getSnapshot)

  const load = useCallback(() => cache.load(name), [cache, name])

  return {
    ...snapshot,

    isLoading:
      snapshot.isLoading || (!snapshot.isLoaded && snapshot.error === null),

    load,
    byId: (id) => cache.byId(name, id),
    byName: (value) => cache.byName(name, value),
    reload: () => cache.reload(name),
  }
}
