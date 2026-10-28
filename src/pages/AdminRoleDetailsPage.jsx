import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { ajwsx } from '../legacy/core/networkLayer/wss'
import UsersDirectoryApi from '../features/access/model/api/usersDirectoryApi'
import {
  RolesApi,
  RulesApi,
  FeaturesApi,
  PermissionsApi,
  RoleDetailsView,
  useRoleDetailsViewModel,
} from '../features/access'

export default function AdminRoleDetailsPage() {
  const { roleId } = useParams()

  const rolesApi = useMemo(() => new RolesApi(ajwsx), [])
  const rulesApi = useMemo(() => new RulesApi(ajwsx), [])
  const featuresApi = useMemo(() => new FeaturesApi(ajwsx), [])
  const permissionsApi = useMemo(() => new PermissionsApi(ajwsx), [])
  const usersDirectoryApi = useMemo(() => new UsersDirectoryApi(ajwsx), [])

  return (
    <RoleDetailsPageContent
      key={roleId}
      roleId={roleId}
      rolesApi={rolesApi}
      rulesApi={rulesApi}
      featuresApi={featuresApi}
      permissionsApi={permissionsApi}
      usersDirectoryApi={usersDirectoryApi}
    />
  )
}

function RoleDetailsPageContent({
  roleId,
  rolesApi,
  rulesApi,
  featuresApi,
  permissionsApi,
  usersDirectoryApi,
}) {
  const id = /^\d+$/.test(roleId ?? '') ? Number(roleId) : NaN

  const viewModel = useRoleDetailsViewModel({
    rolesApi,
    roleId: id,
  })

  return (
    <RoleDetailsView
      viewModel={viewModel}
      rolesApi={rolesApi}
      rulesApi={rulesApi}
      featuresApi={featuresApi}
      permissionsApi={permissionsApi}
      usersDirectoryApi={usersDirectoryApi}
    />
  )
}
