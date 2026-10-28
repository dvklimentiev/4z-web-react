import { useTranslation } from '../../../shared/lib/localization'
import { formatDate, formatValue } from './equipmentPresentation'

export default function AdminEquipmentOverview({ equipment }) {
  const { t, intlLocale } = useTranslation()

  if (!equipment) return null

  return (
    <div className="admin-equipment-detail__grid">
      <div>
        <span>ID</span>
        <strong>{formatValue(equipment.id)}</strong>
      </div>

      <div>
        <span>{t('adminEquipment.fields.serialNumber')}</span>
        <strong>{formatValue(equipment.uid)}</strong>
      </div>

      <div>
        <span>{t('adminEquipment.fields.model')}</span>
        <strong>{formatValue(equipment.model_name)}</strong>
      </div>

      <div>
        <span>{t('adminEquipment.fields.modelType')}</span>
        <strong>{formatValue(equipment.kind)}</strong>
      </div>

      <div>
        <span>{t('adminEquipment.fields.manufactureDate')}</span>
        <strong>{formatDate(equipment.date_made, intlLocale)}</strong>
      </div>

      <div>
        <span>{t('adminEquipment.fields.saleDate')}</span>
        <strong>{formatDate(equipment.date_distrib, intlLocale)}</strong>
      </div>

      <div>
        <span>{t('adminEquipment.fields.portable')}</span>
        <strong>
          {Number(equipment.is_portable)
            ? t('common.boolean.yes')
            : t('common.boolean.no')}
        </strong>
      </div>

      <div>
        <span>{t('adminEquipment.fields.organization')}</span>
        <strong>{formatValue(equipment.units_name)}</strong>
      </div>

      <div>
        <span>{t('adminEquipment.fields.name')}</span>
        <strong>{formatValue(equipment.name)}</strong>
      </div>

      <div>
        <span>{t('adminEquipment.fields.location')}</span>
        <strong>{formatValue(equipment.location)}</strong>
      </div>

      <div className="admin-equipment-detail__grid-wide">
        <span>{t('adminEquipment.fields.description')}</span>
        <strong>{formatValue(equipment.description)}</strong>
      </div>

      <div className="admin-equipment-detail__grid-wide">
        <span>{t('adminEquipment.fields.documentation')}</span>
        <strong>{formatValue(equipment.docs)}</strong>
      </div>
    </div>
  )
}
