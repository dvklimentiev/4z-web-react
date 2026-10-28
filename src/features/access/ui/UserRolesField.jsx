import useUserRolesViewModel from '../viewmodel/useUserRolesViewModel'
import UserRolesSelector from './UserRolesSelector'

export default function UserRolesField(props) {
  const viewModel = useUserRolesViewModel(props)

  return (
    <UserRolesSelector
      viewModel={viewModel}
      disabledReasonKey={props.disabledReasonKey}
    />
  )
}
