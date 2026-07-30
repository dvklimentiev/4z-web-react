import DashboardLayout from '../data/DashboardLayout'
import DashboardWidgetConfigJSONEncoder from './DashboardWidgetConfigJSONEncoder'

export default class DashboardLayoutJSONEncoder {
  static default(layout) {
    if (!(layout instanceof DashboardLayout)) {
      throw new Error('Layout must be a DashboardLayout.')
    }

    return {
      id: layout.id,
      unitId: layout.unitId,
      widgets: layout.widgets.map((widget) =>
        DashboardWidgetConfigJSONEncoder.default(widget),
      ),
    }
  }
}
