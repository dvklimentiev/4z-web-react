import DashboardLayoutJSONDecoder from '../../../model/coder/DashboardLayoutJSONDecoder'
import DashboardLayoutJSONEncoder from '../../../model/coder/DashboardLayoutJSONEncoder'
import DashboardLayout from '../../../model/data/DashboardLayout'
import DashboardWidgetConfig from '../../../model/data/DashboardWidgetConfig'
import DashboardWidgetSize from '../../../model/data/DashboardWidgetSize'

const GRID_COLUMNS = 4

function cloneLayout(layout) {
  return DashboardLayoutJSONDecoder.parse(
    DashboardLayoutJSONEncoder.default(layout),
  )
}

function overlaps(first, second) {
  return !(
    first.x + first.width <= second.x ||
    second.x + second.width <= first.x ||
    first.y + first.height <= second.y ||
    second.y + second.height <= first.y
  )
}

export default class DashboardLayoutEditorModel {
  constructor(layout) {
    if (!(layout instanceof DashboardLayout)) {
      throw new Error('Layout must be a DashboardLayout.')
    }

    this.layout = cloneLayout(layout)
  }

  getLayout() {
    return this.layout
  }

  addWidget({ id, type, size = '1x1', settings = {} }) {
    if (id === null || id === undefined || id === '') {
      throw new Error('Widget id is required.')
    }

    if (
      this.layout.widgets.some((widget) => String(widget.id) === String(id))
    ) {
      throw new Error('Widget id must be unique.')
    }

    if (typeof type !== 'string' || !type.trim()) {
      throw new Error('Widget type is required.')
    }

    const widgetSize = DashboardWidgetSize.from(size)
    const position = this.findAvailablePosition(widgetSize)

    const widget = new DashboardWidgetConfig({
      id,
      type: type.trim(),
      position,
      size: widgetSize,
      settings,
    })

    this.layout.widgets = [...this.layout.widgets, widget]

    return widget
  }

  getWidgetIndex(widgetId) {
    const index = this.layout.widgets.findIndex(
      (widget) => String(widget.id) === String(widgetId),
    )

    if (index === -1) {
      throw new Error('Widget not found.')
    }

    return index
  }

  isPositionAvailable(position, size, ignoredWidgetId = null) {
    const candidate = {
      x: position.x,
      y: position.y,
      width: size.width,
      height: size.height,
    }

    if (
      candidate.x < 0 ||
      candidate.y < 0 ||
      candidate.x + candidate.width > GRID_COLUMNS
    ) {
      return false
    }

    return this.layout.widgets.every((widget) => {
      if (
        ignoredWidgetId !== null &&
        String(widget.id) === String(ignoredWidgetId)
      ) {
        return true
      }

      const occupied = {
        x: widget.position.x,
        y: widget.position.y,
        width: widget.size.width,
        height: widget.size.height,
      }

      return !overlaps(candidate, occupied)
    })
  }

  resizeWidget(widgetId, size) {
    const index = this.getWidgetIndex(widgetId)
    const currentWidget = this.layout.widgets[index]
    const widgetSize = DashboardWidgetSize.from(size)

    const currentArea = currentWidget.size.width * currentWidget.size.height

    const nextArea = widgetSize.width * widgetSize.height

    const canKeepPosition = this.isPositionAvailable(
      currentWidget.position,
      widgetSize,
      currentWidget.id,
    )

    const position = canKeepPosition
      ? currentWidget.position
      : this.findAvailablePosition(widgetSize, currentWidget.id)

    const resizedWidget = new DashboardWidgetConfig({
      id: currentWidget.id,
      type: currentWidget.type,
      position,
      size: widgetSize,
      settings: currentWidget.settings,
    })

    this.layout.widgets = this.layout.widgets.map((widget, widgetIndex) =>
      widgetIndex === index ? resizedWidget : widget,
    )

    if (nextArea < currentArea) {
      this.compactWidgets()
    }

    return this.layout.widgets.find(
      (widget) => String(widget.id) === String(widgetId),
    )
  }

  updateWidgetSettings(widgetId, settings) {
    if (!settings || typeof settings !== 'object' || Array.isArray(settings)) {
      throw new Error('Widget settings must be an object.')
    }

    const index = this.getWidgetIndex(widgetId)
    const currentWidget = this.layout.widgets[index]

    const updatedWidget = new DashboardWidgetConfig({
      id: currentWidget.id,
      type: currentWidget.type,
      position: currentWidget.position,
      size: currentWidget.size,
      settings: {
        ...currentWidget.settings,
        ...settings,
      },
    })

    this.layout.widgets = this.layout.widgets.map((widget, widgetIndex) =>
      widgetIndex === index ? updatedWidget : widget,
    )

    return updatedWidget
  }

  removeWidget(widgetId) {
    const index = this.getWidgetIndex(widgetId)
    const removedWidget = this.layout.widgets[index]

    this.layout.widgets = this.layout.widgets.filter(
      (_, widgetIndex) => widgetIndex !== index,
    )

    this.compactWidgets()

    return removedWidget
  }

  compactWidgets() {
    const widgets = [...this.layout.widgets]

    this.layout.widgets = []

    widgets.forEach((widget) => {
      const position = this.findAvailablePosition(widget.size)

      const compactedWidget = new DashboardWidgetConfig({
        id: widget.id,
        type: widget.type,
        position,
        size: widget.size,
        settings: widget.settings,
      })

      this.layout.widgets = [...this.layout.widgets, compactedWidget]
    })

    return this.layout.widgets
  }

  findAvailablePosition(size, ignoredWidgetId = null) {
    for (let y = 0; ; y += 1) {
      for (let x = 0; x <= GRID_COLUMNS - size.width; x += 1) {
        const position = {
          x,
          y,
        }

        if (this.isPositionAvailable(position, size, ignoredWidgetId)) {
          return position
        }
      }
    }
  }
}
