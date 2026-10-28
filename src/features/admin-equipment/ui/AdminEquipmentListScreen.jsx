import { useNavigate, useOutletContext } from 'react-router-dom'
import * as adminEquipmentApi from '../api/adminEquipmentApi'
import { getEquipmentId } from '../model/equipmentHelpers'
import useAdminEquipmentListViewModel from '../viewmodel/useAdminEquipmentListViewModel'
import useAdminEquipmentCreateViewModel from '../viewmodel/useAdminEquipmentCreateViewModel'
import AdminEquipmentListView from './AdminEquipmentListView'
import AdminEquipmentCreateModal from './AdminEquipmentCreateModal'

export default function AdminEquipmentListScreen() {
  const navigate = useNavigate()
  const { authData } = useOutletContext()

  const listViewModel = useAdminEquipmentListViewModel({
    api: adminEquipmentApi,
    authData,
  })

  const createViewModel = useAdminEquipmentCreateViewModel({
    api: adminEquipmentApi,
    unitId: listViewModel.unitId,
  })

  function openEquipment(item) {
    const id = getEquipmentId(item)

    if (!id) return

    navigate(`/admin/equipment/${encodeURIComponent(id)}`)
  }

  async function submitCreate() {
    const created = await createViewModel.submitCreate()

    if (created) {
      listViewModel.reload()
    }
  }

  return (
    <>
      <AdminEquipmentListView
        viewModel={listViewModel}
        onOpenEquipment={openEquipment}
        onCreate={createViewModel.openCreateModal}
      />

      <AdminEquipmentCreateModal
        viewModel={createViewModel}
        modelOptions={listViewModel.modelOptions}
        onSubmit={submitCreate}
      />
    </>
  )
}
