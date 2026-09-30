import schemeIcon from '../../../../../assets/schemes/tree-item.png'
import Modal from '../../../../../shared/ui/modal/Modal'
import DashboardWidgetCatalog from '../model/DashboardWidgetCatalog'
import documentationIcon from '../../../../../assets/dashboard/widget-documentation.png'
import { useTranslation } from '../../../../../shared/lib/localization'
import malfunctionIcon from '../../../../../assets/equipments/tree-sensor-error.png'
import calendarIcon from '../../../../../assets/dashboard/widget-calendar.png'
import maintenanceIcon from '../../../../../assets/dashboard/maintenance-widget.png'

const WIDGET_ICONS = {
  'scheme-list': schemeIcon,
  documentation: documentationIcon,
  'malfunction-list': malfunctionIcon,
  calendar: calendarIcon,
  'maintenance-calendar': maintenanceIcon,
}

const WIDGET_DEFINITIONS = DashboardWidgetCatalog.getAll()

export default function DashboardWidgetPicker({ isOpen, onSelect, onClose }) {
  const { t } = useTranslation()
  return (
    <Modal
      isOpen={isOpen}
      title={t('dashboard.editor.addWidget')}
      size="md"
      onClose={onClose}
      showDefaultAction={false}
    >
      <div className="dashboard-widget-picker">
        {WIDGET_DEFINITIONS.map((definition) => (
          <button
            key={definition.type}
            type="button"
            className="dashboard-widget-picker__item"
            onClick={() => onSelect(definition.type)}
          >
            <img
              className="dashboard-widget-picker__icon"
              src={WIDGET_ICONS[definition.type]}
              alt=""
            />

            <span className="dashboard-widget-picker__content">
              <span className="dashboard-widget-picker__title">
                {t(definition.titleKey)}
              </span>

              <span className="dashboard-widget-picker__description">
                {t(definition.descriptionKey)}
              </span>
            </span>
          </button>
        ))}
      </div>
    </Modal>
  )
}
