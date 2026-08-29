import DashboardGrid from '../../grid/ui/DashboardGrid'
import DashboardWidgetPicker from './DashboardWidgetPicker'
import useDashboardEditor from './useDashboardEditor'
import DashboardWidgetSettingsPanel from './DashboardWidgetSettingsPanel'
import './dashboardEditor.css'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function DashboardEditor({
  layout,
  onSave,
  renderWidget,
  renderWidgetSettings,
}) {
  const { t } = useTranslation()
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
        <h1 className="dashboard-editor__title">{t('dashboard.title')}</h1>

        <div className="dashboard-editor__actions">
          {!state.isEditing && (
            <button
              type="button"
              className="dashboard-editor__button"
              onClick={() => presenter.startEditing(layout)}
            >
              {t('common.actions.configure')}
            </button>
          )}

          {state.isEditing && (
            <>
              <button
                type="button"
                className="dashboard-editor__button"
                onClick={() => presenter.openWidgetPicker()}
              >
                {t('common.actions.add')}
              </button>

              <button
                type="button"
                className="dashboard-editor__button"
                onClick={() => presenter.cancelEditing()}
              >
                {t('common.actions.cancel')}
              </button>

              <button
                type="button"
                className="dashboard-editor__button dashboard-editor__button--primary"
                onClick={() => presenter.saveEditing()}
              >
                {t('common.actions.save')}
              </button>
            </>
          )}
        </div>
      </header>

      {state.isEditing && selectedWidget && (
        <DashboardWidgetSettingsPanel
          widget={selectedWidget}
          onRemove={(widgetId) => presenter.removeWidget(widgetId)}
          onClose={() => presenter.clearWidgetSelection()}
        >
          {renderWidgetSettings?.(selectedWidget, (settings) =>
            presenter.updateWidgetSettings(selectedWidget.id, settings),
          )}
        </DashboardWidgetSettingsPanel>
      )}

      <DashboardGrid
        widgets={visibleLayout.widgets}
        renderWidget={renderWidget}
        isEditing={state.isEditing}
        selectedWidgetId={state.selectedWidgetId}
        onSelectWidget={(widgetId) => presenter.selectWidget(widgetId)}
        onLayoutChange={(gridLayout) => presenter.applyGridLayout(gridLayout)}
      />

      <DashboardWidgetPicker
        isOpen={state.isWidgetPickerOpen}
        onSelect={handleWidgetSelect}
        onClose={() => presenter.closeWidgetPicker()}
      />
    </div>
  )
}
