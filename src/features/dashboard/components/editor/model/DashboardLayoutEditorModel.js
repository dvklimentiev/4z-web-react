import DashboardLayoutJSONDecoder from '../../../model/coder/DashboardLayoutJSONDecoder'
import DashboardLayoutJSONEncoder from '../../../model/coder/DashboardLayoutJSONEncoder'
import DashboardLayout from '../../../model/data/DashboardLayout'
import DashboardWidgetConfig from '../../../model/data/DashboardWidgetConfig'
import DashboardWidgetSize from '../../../model/data/DashboardWidgetSize'
import { DASHBOARD_GRID_COLUMNS } from '../../grid/model/dashboardGridLayoutAdapter'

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
      candidate.x + candidate.width > DASHBOARD_GRID_COLUMNS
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

  applyWidgetPlacements(placements) {
    if (!Array.isArray(placements)) {
      throw new Error('Widget placements must be an array.')
    }

    if (placements.length !== this.layout.widgets.length) {
      throw new Error('Widget placements count does not match layout.')
    }

    const placementsById = new Map()

    placements.forEach((placement) => {
      const widgetId = String(placement.id)

      if (placementsById.has(widgetId)) {
        throw new Error('Widget placement ids must be unique.')
      }

      placementsById.set(widgetId, placement)
    })

    const widgets = this.layout.widgets.map((widget) => {
      const placement = placementsById.get(String(widget.id))

      if (!placement) {
        throw new Error('Widget placement not found.')
      }

      const position = {
        x: Number(placement.position?.x),
        y: Number(placement.position?.y),
      }

      if (!Number.isInteger(position.x) || !Number.isInteger(position.y)) {
        throw new Error('Widget position must contain integer coordinates.')
      }

      const size = DashboardWidgetSize.from(placement.size)

      if (
        position.x < 0 ||
        position.y < 0 ||
        position.x + size.width > DASHBOARD_GRID_COLUMNS
      ) {
        throw new Error('Widget placement is outside dashboard grid.')
      }

      return new DashboardWidgetConfig({
        id: widget.id,
        type: widget.type,
        position,
        size,
        settings: widget.settings,
      })
    })

    widgets.forEach((widget, widgetIndex) => {
      const occupied = {
        x: widget.position.x,
        y: widget.position.y,
        width: widget.size.width,
        height: widget.size.height,
      }

      widgets.slice(widgetIndex + 1).forEach((otherWidget) => {
        const otherOccupied = {
          x: otherWidget.position.x,
          y: otherWidget.position.y,
          width: otherWidget.size.width,
          height: otherWidget.size.height,
        }

        if (overlaps(occupied, otherOccupied)) {
          throw new Error('Widget placements must not overlap.')
        }
      })
    })

    this.layout.widgets = widgets

    return this.layout.widgets
  }

  removeWidget(widgetId) {
    const index = this.getWidgetIndex(widgetId)
    const removedWidget = this.layout.widgets[index]

    this.layout.widgets = this.layout.widgets.filter(
      (_, widgetIndex) => widgetIndex !== index,
    )

    return removedWidget
  }

  findAvailablePosition(size, ignoredWidgetId = null) {
    for (let y = 0; ; y += 1) {
      for (let x = 0; x <= DASHBOARD_GRID_COLUMNS - size.width; x += 1) {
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
