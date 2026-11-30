import { useMemo } from 'react'
import { ajwsx } from '../../../legacy/core/networkLayer/wss'
import { PermissionsApi } from '../../access'
import FilesApi from '../model/api/filesApi'

export default function useFilesServices() {
  return useMemo(() => {
    const filesApi = new FilesApi(ajwsx)
    const api = new PermissionsApi(ajwsx)

    if (!import.meta.env.DEV) {
      return { filesApi, permissionsApi: api }
    }

    const permissionsApi = {
      check(featureName) {
        if (
          ['files.list', 'files.upload', 'files.delete'].includes(featureName)
        ) {
          return Promise.resolve({ result: 1, reason: 'allow' })
        }

        return api.check(featureName)
      },
    }

    return { filesApi, permissionsApi }
  }, [])
}
