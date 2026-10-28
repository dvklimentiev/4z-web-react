import emptyStateIcon from '../../../assets/equipments/empty-state.png'
import { useTranslation } from '../../../shared/lib/localization'

export default function EquipmentEmptyState() {
  const { t } = useTranslation()
  return (
    <div className="equipment-empty-state">
      <img src={emptyStateIcon} alt="" />
      <p>{t('equipment.emptyState.selectFromList')}</p>
    </div>
  )
}
