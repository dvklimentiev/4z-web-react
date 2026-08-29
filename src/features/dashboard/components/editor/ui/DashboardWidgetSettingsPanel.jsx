import DashboardWidgetCatalog from '../model/DashboardWidgetCatalog'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function DashboardWidgetSettingsPanel({
  widget,
  onRemove,
  onClose,
  children,
}) {
  const { t } = useTranslation()
  const definition = DashboardWidgetCatalog.get(widget.type)

  if (!definition) {
    return null
  }

  const definitionTitle = t(definition.titleKey)

  return (
    <section
      className="dashboard-widget-settings"
      aria-label={t('dashboard.editor.widgetSettings', {
        title: definitionTitle,
      })}
    >
      <div className="dashboard-widget-settings__heading">
        <h2 className="dashboard-widget-settings__title">{definitionTitle}</h2>

        <button
          type="button"
          className="dashboard-widget-settings__close"
          onClick={onClose}
        >
          {t('common.actions.close')}
        </button>
      </div>

      <div className="dashboard-widget-settings__controls">
        {children}

        <button
          type="button"
          className="dashboard-widget-settings__remove"
          onClick={() => onRemove(widget.id)}
        >
          {t('dashboard.editor.removeWidget')}
        </button>
      </div>
    </section>
  )
}
