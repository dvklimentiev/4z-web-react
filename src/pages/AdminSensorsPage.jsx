import { useNavigate, useParams } from 'react-router-dom'
import * as adminSensorsApi from '../features/admin-sensors/api/adminSensorsApi'
import useAdminSensorsViewModel from '../features/admin-sensors/viewmodel/useAdminSensorsViewModel'
import useAdminSensorViewModel from '../features/admin-sensors/viewmodel/useAdminSensorViewModel'
import AdminSensorsView from '../features/admin-sensors/ui/AdminSensorsView'
import AdminSensorView from '../features/admin-sensors/ui/AdminSensorView'
import './adminSensorsPage.css'

export default function AdminSensorsPage() {
  const { sensorId } = useParams()

  return sensorId ? (
    <SensorScreen key={sensorId} sensorId={sensorId} />
  ) : (
    <SensorsListScreen />
  )
}

function SensorsListScreen() {
  const navigate = useNavigate()

  const viewModel = useAdminSensorsViewModel({
    api: adminSensorsApi,
  })

  function openSensor(sensor) {
    navigate(`/admin/sensors/${encodeURIComponent(sensor.id)}`)
  }

  return <AdminSensorsView viewModel={viewModel} onOpenSensor={openSensor} />
}

function SensorScreen({ sensorId }) {
  const viewModel = useAdminSensorViewModel({
    api: adminSensorsApi,
    sensorId,
  })

  return <AdminSensorView viewModel={viewModel} sensorId={sensorId} />
}
