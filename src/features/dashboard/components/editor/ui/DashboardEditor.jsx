import DashboardGrid from '../../grid/ui/DashboardGrid'
import DashboardWidgetPicker from './DashboardWidgetPicker'
import useDashboardEditor from './useDashboardEditor'
import DashboardWidgetSettingsPanel from './DashboardWidgetSettingsPanel'
import SchemeListWidgetSettings from '../../scheme-list/ui/SchemeListWidgetSettings'
import DocumentationWidgetSettings from '../../documentation/ui/DocumentationWidgetSettings'
import './dashboardEditor.css'

export default function DashboardEditor({ layout, unitId, onSave }) {
  const { state, presenter, visibleLayout, selectedWidget } =
    useDashboardEditor({
      layout,
      onSave,
    })

  function handleWidgetSelect(type) {
    presenter.addWidgetByType(type)
  }

  return (
    <div
      className={
        state.isEditing
          ? 'dashboard-editor dashboard-editor--active'
          : 'dashboard-editor'
      }
    >
      <header className="dashboard-editor__header">
        <h1 className="dashboard-editor__title">Главная</h1>

        <div className="dashboard-editor__actions">
          {!state.isEditing && (
            <button
              type="button"
              className="dashboard-editor__button"
              onClick={() => presenter.startEditing(layout)}
            >
              Настроить
            </button>
          )}

          {state.isEditing && (
            <>
              <button
                type="button"
                className="dashboard-editor__button"
                onClick={() => presenter.openWidgetPicker()}
              >
                Добавить
              </button>

              <button
                type="button"
                className="dashboard-editor__button"
                onClick={() => presenter.cancelEditing()}
              >
                Отмена
              </button>

              <button
                type="button"
                className="dashboard-editor__button dashboard-editor__button--primary"
                onClick={() => presenter.saveEditing()}
              >
                Сохранить
              </button>
            </>
          )}
        </div>
      </header>

      {state.isEditing && selectedWidget && (
        <DashboardWidgetSettingsPanel
          widget={selectedWidget}
          onResize={(widgetId, size) => presenter.resizeWidget(widgetId, size)}
          onRemove={(widgetId) => presenter.removeWidget(widgetId)}
          onClose={() => presenter.clearWidgetSelection()}
        >
          {selectedWidget.type === 'scheme-list' && (
            <SchemeListWidgetSettings
              key={`${unitId}:${selectedWidget.id}`}
              unitId={unitId}
              settings={selectedWidget.settings}
              onChange={(settings) =>
                presenter.updateWidgetSettings(selectedWidget.id, settings)
              }
            />
          )}

          {selectedWidget.type === 'documentation' && (
            <DocumentationWidgetSettings
              key={`documentation:${selectedWidget.id}`}
              settings={selectedWidget.settings}
              onChange={(settings) =>
                presenter.updateWidgetSettings(selectedWidget.id, settings)
              }
            />
          )}
        </DashboardWidgetSettingsPanel>
      )}

      <DashboardGrid
        widgets={visibleLayout.widgets}
        unitId={unitId}
        isEditing={state.isEditing}
        selectedWidgetId={state.selectedWidgetId}
        onSelectWidget={(widgetId) => presenter.selectWidget(widgetId)}
      />

      <DashboardWidgetPicker
        isOpen={state.isWidgetPickerOpen}
        onSelect={handleWidgetSelect}
        onClose={() => presenter.closeWidgetPicker()}
      />
    </div>
  )
}
