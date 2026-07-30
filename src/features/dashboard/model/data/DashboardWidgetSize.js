const SIZES = {
  '1x1': {
    width: 1,
    height: 1,
  },
  '2x1': {
    width: 2,
    height: 1,
  },
  '1x2': {
    width: 1,
    height: 2,
  },
  '2x2': {
    width: 2,
    height: 2,
  },
}

export default class DashboardWidgetSize {
  constructor(value = '1x1') {
    const size = SIZES[value]

    if (!size) {
      throw new Error(`Unsupported dashboard widget size: ${value}`)
    }

    this.value = value
    this.width = size.width
    this.height = size.height

    Object.freeze(this)
  }

  static from(value) {
    if (value instanceof DashboardWidgetSize) {
      return value
    }

    return new DashboardWidgetSize(value)
  }
}
