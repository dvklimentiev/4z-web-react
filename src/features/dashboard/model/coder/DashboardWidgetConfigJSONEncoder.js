import DashboardWidgetConfig from '../data/DashboardWidgetConfig'

export default class DashboardWidgetConfigJSONEncoder {
  static default(widget) {
    if (!(widget instanceof DashboardWidgetConfig)) {
      throw new Error('Widget must be a DashboardWidgetConfig.')
    }

    return {
      id: widget.id,
      type: widget.type,
      position: {
        x: widget.position.x,
        y: widget.position.y,
      },
      size: widget.size.value,
      settings: {
        ...widget.settings,
      },
    }
  }
}
