import DashboardWidgetConfig from '../data/DashboardWidgetConfig'

export default class DashboardWidgetConfigJSONDecoder {
  static parse(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('Invalid dashboard widget data.')
    }

    return new DashboardWidgetConfig({
      id: data.id ?? null,
      type: data.type ?? null,
      position: {
        x: data.position?.x ?? 0,
        y: data.position?.y ?? 0,
      },
      size: data.size ?? '1x1',
      settings:
        data.settings &&
        typeof data.settings === 'object' &&
        !Array.isArray(data.settings)
          ? data.settings
          : {},
    })
  }
}
