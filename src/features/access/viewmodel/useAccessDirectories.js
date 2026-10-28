import { useContext } from 'react'
import AccessDirectoriesContext from './AccessDirectoriesContext'

export default function useAccessDirectories() {
  const cache = useContext(AccessDirectoriesContext)

  if (!cache) {
    throw new Error(
      'useAccessDirectories должен использоваться внутри AccessDirectoriesProvider',
    )
  }

  return cache
}
