import DashboardLayout from '../data/DashboardLayout'
import DashboardWidgetConfigJSONDecoder from './DashboardWidgetConfigJSONDecoder'

export default class DashboardLayoutJSONDecoder {
  static parse(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('Invalid dashboard layout data.')
    }

    const widgets = Array.isArray(data.widgets)
      ? data.widgets.map((widget) =>
          DashboardWidgetConfigJSONDecoder.parse(widget),
        )
      : []

    return new DashboardLayout({
      id: data.id ?? null,
      unitId: data.unitId ?? null,
      widgets,
    })
  }
}
