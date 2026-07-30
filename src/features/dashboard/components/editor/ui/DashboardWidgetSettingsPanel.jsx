import DashboardWidgetCatalog from '../model/DashboardWidgetCatalog'

export default function DashboardWidgetSettingsPanel({
  widget,
  onRemove,
  onClose,
  children,
}) {
  const definition = DashboardWidgetCatalog.get(widget.type)

  if (!definition) {
    return null
  }

  return (
    <section
      className="dashboard-widget-settings"
      aria-label={`Настройки виджета ${definition.title}`}
    >
      <div className="dashboard-widget-settings__heading">
        <h2 className="dashboard-widget-settings__title">{definition.title}</h2>

        <button
          type="button"
          className="dashboard-widget-settings__close"
          onClick={onClose}
        >
          Закрыть
        </button>
      </div>

      <div className="dashboard-widget-settings__controls">
        {children}

        <button
          type="button"
          className="dashboard-widget-settings__remove"
          onClick={() => onRemove(widget.id)}
        >
          Удалить виджет
        </button>
      </div>
    </section>
  )
}
