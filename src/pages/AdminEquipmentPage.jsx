import { useParams } from 'react-router-dom'
import AdminEquipmentListScreen from '../features/admin-equipment/ui/AdminEquipmentListScreen'
import AdminEquipmentDetailScreen from '../features/admin-equipment/ui/AdminEquipmentDetailScreen'
import './adminEquipmentPage.css'

export default function AdminEquipmentPage() {
  const { equipmentId } = useParams()

  return equipmentId ? (
    <AdminEquipmentDetailScreen key={equipmentId} equipmentId={equipmentId} />
  ) : (
    <AdminEquipmentListScreen />
  )
}
