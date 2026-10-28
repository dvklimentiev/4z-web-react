import AccessDirectoryCache from './AccessDirectoryCache'
import FeaturesApi from '../api/featuresApi'
import FeatureGroupsApi from '../api/featureGroupsApi'
import RolesApi from '../api/rolesApi'
import RoleGroupsApi from '../api/roleGroupsApi'
import UsersDirectoryApi from '../api/usersDirectoryApi'

export default function createAccessDirectoryCache(connector) {
  const featuresApi = new FeaturesApi(connector)
  const featureGroupsApi = new FeatureGroupsApi(connector)
  const rolesApi = new RolesApi(connector)
  const roleGroupsApi = new RoleGroupsApi(connector)
  const usersDirectoryApi = new UsersDirectoryApi(connector)

  return new AccessDirectoryCache({
    features: (options) => featuresApi.findAll({}, options),
    featureGroups: (options) => featureGroupsApi.findAll({}, options),
    roles: (options) => rolesApi.findAll({}, options),
    roleGroups: (options) => roleGroupsApi.findAll({}, options),
    users: (options) => usersDirectoryApi.findAll(options),
  })
}
