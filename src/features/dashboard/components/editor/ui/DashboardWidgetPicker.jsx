import schemeIcon from '../../../../../assets/schemes/tree-item.png'
import Modal from '../../../../../shared/ui/modal/Modal'
import DashboardWidgetCatalog from '../model/DashboardWidgetCatalog'
import documentationIcon from '../../../../../assets/dashboard/widget-documentation.png'

const WIDGET_ICONS = {
  'scheme-list': schemeIcon,
  documentation: documentationIcon,
}

const WIDGET_DEFINITIONS = DashboardWidgetCatalog.getAll()

export default function DashboardWidgetPicker({ isOpen, onSelect, onClose }) {
  return (
    <Modal
      isOpen={isOpen}
      title="Добавить виджет"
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
                {definition.title}
              </span>

              <span className="dashboard-widget-picker__description">
                {definition.description}
              </span>
            </span>
          </button>
        ))}
      </div>
    </Modal>
  )
}
