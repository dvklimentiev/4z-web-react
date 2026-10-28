import { useOutletContext } from 'react-router-dom'
import * as adminEquipmentApi from '../api/adminEquipmentApi'
import * as adminUsersApi from '../../admin-users/api/adminUsersApi'
import * as adminSensorsApi from '../../admin-sensors/api/adminSensorsApi'
import useAdminEquipmentDetailViewModel from '../viewmodel/useAdminEquipmentDetailViewModel'
import useAdminEquipmentTabsViewModel from '../viewmodel/useAdminEquipmentTabsViewModel'
import useAdminEquipmentPermissionsViewModel from '../viewmodel/useAdminEquipmentPermissionsViewModel'
import useAdminEquipmentPairingViewModel from '../viewmodel/useAdminEquipmentPairingViewModel'
import AdminEquipmentDetailView from './AdminEquipmentDetailView'

export default function AdminEquipmentDetailScreen({ equipmentId }) {
  const { authData } = useOutletContext()

  const viewModel = useAdminEquipmentDetailViewModel({
    api: adminEquipmentApi,
    equipmentId,
    authData,
  })

  const tabOptions = {
    api: adminEquipmentApi,
    equipment: viewModel.selectedEquipment,
    activeTab: viewModel.activeTab,
    tabRevision: viewModel.tabRevision,
  }

  const tabsViewModel = useAdminEquipmentTabsViewModel(tabOptions)

  const permissionsViewModel = useAdminEquipmentPermissionsViewModel({
    ...tabOptions,
    usersApi: adminUsersApi,
    patchEquipment: viewModel.patchEquipment,
  })

  const pairingViewModel = useAdminEquipmentPairingViewModel({
    ...tabOptions,
    sensorsApi: adminSensorsApi,
  })

  return (
    <AdminEquipmentDetailView
      equipmentId={equipmentId}
      viewModel={viewModel}
      tabsViewModel={tabsViewModel}
      permissionsViewModel={permissionsViewModel}
      pairingViewModel={pairingViewModel}
    />
  )
}
