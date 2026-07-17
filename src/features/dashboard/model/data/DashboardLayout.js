import DashboardWidgetConfig from './DashboardWidgetConfig'

export default class DashboardLayout {
  constructor(data = {}) {
    this.id = data.id ?? null
    this.unitId = data.unitId ?? null

    this.widgets = Array.isArray(data.widgets)
      ? data.widgets.map((widget) =>
          widget instanceof DashboardWidgetConfig
            ? widget
            : new DashboardWidgetConfig(widget),
        )
      : []

    Object.seal(this)
  }
}
