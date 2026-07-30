import { useRef } from 'react'
import DatasetChart from './DatasetChart'
import DatasetTable from './DatasetTable'
import useDatasetViewerResize from './useDatasetViewerResize'

export default function DatasetViewer({
  rows,
  proxy,
  tableWidth,
  isResizing,
  presenter,
  onInsertParameter,
  onReplaceParameter,
  onRemoveParameter,
}) {
  const viewerRef = useRef(null)

  useDatasetViewerResize({
    viewerRef,
    presenter,
    isResizing,
  })

  function handleResizeStart(event) {
    event.preventDefault()
    presenter.startViewerResizing()
  }

  return (
    <div
      ref={viewerRef}
      className={`archive-viewer ${
        isResizing ? 'archive-viewer--resizing' : ''
      }`}
      style={{
        '--archive-table-width': `${tableWidth}%`,
      }}
    >
      <div className="archive-viewer__table">
        <DatasetTable
          rows={rows}
          proxy={proxy}
          onInsertParameter={onInsertParameter}
          onReplaceParameter={onReplaceParameter}
          onRemoveParameter={onRemoveParameter}
        />
      </div>

      <div
        className="archive-viewer__resizer"
        role="separator"
        aria-orientation="vertical"
        onMouseDown={handleResizeStart}
      />

      <div className="archive-viewer__chart">
        <DatasetChart rows={rows} proxy={proxy} />
      </div>
    </div>
  )
}
