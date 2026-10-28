import { useMemo } from 'react'
import GridLayout, { useContainerWidth } from 'react-grid-layout'
import preserveGapsCompactor from '../model/preserveGapsCompactor'
import 'react-grid-layout/css/styles.css'
import 'react-resizable/css/styles.css'
import {
  createGridLayout,
  DASHBOARD_GRID_COLUMNS,
} from '../model/dashboardGridLayoutAdapter'
import { GridBackground } from 'react-grid-layout/extras'
import './dashboardGrid.css'
import { useTranslation } from '../../../../../shared/lib/localization'

const MIN_EDITING_ROWS = 3

const DESKTOP_GRID_MIN_WIDTH = 1001

const GRID_CONFIG = {
  cols: DASHBOARD_GRID_COLUMNS,
  rowHeight: 180,
  margin: [16, 16],
  containerPadding: [0, 0],
}

const EDIT_DRAG_CONFIG = {
  enabled: true,
  bounded: false,
}

const VIEW_DRAG_CONFIG = {
  enabled: false,
}

const EDIT_RESIZE_CONFIG = {
  enabled: true,
  handles: ['e', 's', 'se'],
}

const VIEW_RESIZE_CONFIG = {
  enabled: false,
}

export default function DashboardGrid({
  widgets = [],
  renderWidget,
  isEditing = false,
  selectedWidgetId = null,
  onSelectWidget,
  onLayoutChange,
}) {
  const { t } = useTranslation()
  const { width, containerRef, mounted } = useContainerWidth({
    measureBeforeMount: true,
  })

  const isDesktopGrid = mounted && width >= DESKTOP_GRID_MIN_WIDTH
  const isGridEditing = isEditing && isDesktopGrid

  const gridLayout = useMemo(() => createGridLayout(widgets), [widgets])

  const backgroundRows = useMemo(() => {
    const occupiedRows = gridLayout.reduce(
      (maximum, item) => Math.max(maximum, item.y + item.h),
      0,
    )

    return Math.max(MIN_EDITING_ROWS, occupiedRows + 1)
  }, [gridLayout])

  const editingGridHeight =
    backgroundRows * GRID_CONFIG.rowHeight +
    (backgroundRows - 1) * GRID_CONFIG.margin[1]

  function handleInteractionStop(nextLayout) {
    onLayoutChange?.(nextLayout)
  }

  function renderGridWidget(widget, index, isCompact = false) {
    const isSelected = String(widget.id) === String(selectedWidgetId)

    return (
      <div
        key={String(widget.id ?? `${widget.type}-${index}`)}
        className={
          isSelected
            ? 'dashboard-grid__item dashboard-grid__item--selected'
            : 'dashboard-grid__item'
        }
        data-width={isCompact ? widget.size.width : undefined}
        data-height={isCompact ? widget.size.height : undefined}
        onClick={isEditing ? () => onSelectWidget?.(widget.id) : undefined}
      >
        {renderWidget?.(widget)}
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className="dashboard-grid-container"
      style={isGridEditing ? { minHeight: editingGridHeight } : undefined}
      aria-label={t('dashboard.grid.label')}
    >
      {widgets.length === 0 && (
        <div className="dashboard-grid-empty">{t('dashboard.grid.empty')}</div>
      )}

      {isGridEditing && mounted && (
        <GridBackground
          className="dashboard-grid__background"
          width={width}
          cols={GRID_CONFIG.cols}
          rowHeight={GRID_CONFIG.rowHeight}
          margin={GRID_CONFIG.margin}
          containerPadding={GRID_CONFIG.containerPadding}
          rows={backgroundRows}
          color="var(--color-surface)"
          borderRadius={8}
        />
      )}

      {isEditing && mounted && !isDesktopGrid && (
        <p className="dashboard-grid__compact-notice" role="status">
          {t('dashboard.grid.compactNotice')}
        </p>
      )}

      {widgets.length > 0 && mounted && !isDesktopGrid && (
        <div className="dashboard-grid dashboard-grid--compact">
          {widgets.map((widget, index) =>
            renderGridWidget(widget, index, true),
          )}
        </div>
      )}

      {widgets.length > 0 && mounted && isDesktopGrid && (
        <GridLayout
          className="dashboard-grid"
          width={width}
          layout={gridLayout}
          gridConfig={GRID_CONFIG}
          dragConfig={isGridEditing ? EDIT_DRAG_CONFIG : VIEW_DRAG_CONFIG}
          resizeConfig={isGridEditing ? EDIT_RESIZE_CONFIG : VIEW_RESIZE_CONFIG}
          compactor={preserveGapsCompactor}
          onDragStop={handleInteractionStop}
          onResizeStop={handleInteractionStop}
        >
          {widgets.map((widget, index) => renderGridWidget(widget, index))}
        </GridLayout>
      )}
    </div>
  )
}
