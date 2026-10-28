import { useEffect, useState } from 'react'
import { ajwsx } from '../../../legacy/core/networkLayer/wss'
import createAccessDirectoryCache from '../model/cache/createAccessDirectoryCache'
import AccessDirectoriesContext from '../viewmodel/AccessDirectoriesContext'

export default function AccessDirectoriesProvider({ children }) {
  const [cache] = useState(() => createAccessDirectoryCache(ajwsx))

  useEffect(() => {
    cache.preload()

    return () => {
      cache.clear()
    }
  }, [cache])

  return (
    <AccessDirectoriesContext.Provider value={cache}>
      {children}
    </AccessDirectoriesContext.Provider>
  )
}
