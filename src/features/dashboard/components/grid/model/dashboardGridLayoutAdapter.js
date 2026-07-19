export const DASHBOARD_GRID_COLUMNS = 4

const MIN_WIDGET_WIDTH = 1
const MAX_WIDGET_WIDTH = 2
const MIN_WIDGET_HEIGHT = 1
const MAX_WIDGET_HEIGHT = 2

export function createGridLayout(widgets = []) {
  return widgets.map((widget) => ({
    i: String(widget.id),
    x: widget.position.x,
    y: widget.position.y,
    w: widget.size.width,
    h: widget.size.height,
    minW: MIN_WIDGET_WIDTH,
    maxW: MAX_WIDGET_WIDTH,
    minH: MIN_WIDGET_HEIGHT,
    maxH: MAX_WIDGET_HEIGHT,
  }))
}

export function createWidgetPlacements(gridLayout = []) {
  return gridLayout.map((item) => ({
    id: item.i,

    position: {
      x: item.x,
      y: item.y,
    },

    size: `${item.w}x${item.h}`,
  }))
}
