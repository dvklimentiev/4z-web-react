import DashboardWidgetRenderer from './DashboardWidgetRenderer'
import './dashboardGrid.css'

export default function DashboardGrid({
  widgets = [],
  unitId,
  isEditing = false,
  selectedWidgetId = null,
  onSelectWidget,
}) {
  if (widgets.length === 0) {
    return <div className="dashboard-grid-empty">Виджеты не добавлены</div>
  }

  return (
    <div className="dashboard-grid" aria-label="Виджеты главного экрана">
      {widgets.map((widget, index) => {
        const isSelected = String(widget.id) === String(selectedWidgetId)

        return (
          <div
            key={widget.id ?? `${widget.type}-${index}`}
            className={
              isSelected
                ? 'dashboard-grid__item dashboard-grid__item--selected'
                : 'dashboard-grid__item'
            }
            data-width={widget.size.width}
            style={{
              '--dashboard-widget-column': widget.position.x + 1,
              '--dashboard-widget-row': widget.position.y + 1,
              '--dashboard-widget-width': widget.size.width,
              '--dashboard-widget-height': widget.size.height,
            }}
          >
            <DashboardWidgetRenderer widget={widget} unitId={unitId} />

            {isEditing && (
              <button
                type="button"
                className="dashboard-grid__selector"
                aria-label="Настроить виджет"
                title="Настроить виджет"
                onClick={() => onSelectWidget?.(widget.id)}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
