import { useMemo } from 'react'
import { ajwsx } from '../legacy/core/networkLayer/wss'
import FeatureGroupsApi from '../features/access/model/api/featureGroupsApi'
import PermissionsApi from '../features/access/model/api/permissionsApi'
import {
  FeaturesApi,
  FeaturesView,
  useFeaturesViewModel,
} from '../features/access'

export default function AdminFeaturesPage() {
  const featuresApi = useMemo(() => new FeaturesApi(ajwsx), [])
  const featureGroupsApi = useMemo(() => new FeatureGroupsApi(ajwsx), [])
  const permissionsApi = useMemo(() => new PermissionsApi(ajwsx), [])

  const viewModel = useFeaturesViewModel({
    featuresApi,
    featureGroupsApi,
    permissionsApi,
  })

  return <FeaturesView viewModel={viewModel} />
}
