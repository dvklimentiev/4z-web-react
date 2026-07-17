import DashboardWidgetSize from './DashboardWidgetSize'

export default class DashboardWidgetConfig {
  constructor(data = {}) {
    this.id = data.id ?? null
    this.type = data.type ?? null

    this.position = {
      x: Number(data.position?.x ?? 0),
      y: Number(data.position?.y ?? 0),
    }

    this.size = DashboardWidgetSize.from(data.size ?? '1x1')

    this.settings =
      data.settings &&
      typeof data.settings === 'object' &&
      !Array.isArray(data.settings)
        ? { ...data.settings }
        : {}

    Object.seal(this)
  }
}
