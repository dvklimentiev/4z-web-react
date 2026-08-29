import emptyStateIcon from '../../../assets/equipments/empty-state.png'

export default function EquipmentEmptyState() {
  return (
    <div className="equipment-empty-state">
      <img src={emptyStateIcon} alt="" />
      <p>Выберите оборудование из списка</p>
    </div>
  )
}
