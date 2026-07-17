import DashboardWidgetCatalog from '../model/DashboardWidgetCatalog'

export default function DashboardWidgetSettingsPanel({
  widget,
  onResize,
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
        <fieldset className="dashboard-widget-settings__size">
          <legend className="dashboard-widget-settings__label">Размер</legend>

          <div className="dashboard-widget-settings__segments">
            {definition.availableSizes.map((size) => (
              <button
                key={size}
                type="button"
                className={
                  widget.size.value === size
                    ? 'dashboard-widget-settings__segment dashboard-widget-settings__segment--active'
                    : 'dashboard-widget-settings__segment'
                }
                aria-pressed={widget.size.value === size}
                onClick={() => onResize(widget.id, size)}
              >
                {size}
              </button>
            ))}
          </div>
        </fieldset>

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
