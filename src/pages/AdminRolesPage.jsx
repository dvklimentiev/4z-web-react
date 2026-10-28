import { useMemo } from 'react'
import { ajwsx } from '../legacy/core/networkLayer/wss'
import FeatureGroupsApi from '../features/access/model/api/featureGroupsApi'
import UsersDirectoryApi from '../features/access/model/api/usersDirectoryApi'
import {
  RolesApi,
  FeaturesApi,
  PermissionsApi,
  AccessView,
  useAccessViewModel,
  RulesApi,
} from '../features/access'

export default function AdminRolesPage() {
  const rolesApi = useMemo(() => new RolesApi(ajwsx), [])
  const rulesApi = useMemo(() => new RulesApi(ajwsx), [])
  const featuresApi = useMemo(() => new FeaturesApi(ajwsx), [])
  const permissionsApi = useMemo(() => new PermissionsApi(ajwsx), [])

  const featureGroupsApi = useMemo(() => new FeatureGroupsApi(ajwsx), [])

  const usersDirectoryApi = useMemo(() => new UsersDirectoryApi(ajwsx), [])

  const viewModel = useAccessViewModel({
    rolesApi,
    rulesApi,
    featuresApi,
    featureGroupsApi,
    permissionsApi,
    usersDirectoryApi,
  })

  return <AccessView viewModel={viewModel} />
}
