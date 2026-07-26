import Loader from '../../../../../shared/ui/loader/Loader'
import DatasetTree from './DatasetTree'

export default function ArchiveSidebar({
  items,
  search,
  selectedId,
  openIds,
  isLoading,
  error,
  onSearch,
  onToggle,
  onSelect,
  onContextMenu,
  onResizeStart,
}) {
  return (
    <aside className="archive-sidebar">
      <div
        className="archive-sidebar__resizer"
        onMouseDown={(event) => {
          event.preventDefault()
          onResizeStart()
        }}
      />

      <input
        className="archive-search"
        type="search"
        placeholder="Поиск"
        value={search}
        onChange={(event) => onSearch(event.target.value)}
      />

      <div
        className="archive-list"
        onContextMenu={(event) => {
          event.preventDefault()
          event.stopPropagation()

          onContextMenu(event, null)
        }}
      >
        {isLoading && <Loader />}

        {!isLoading && error && <p className="dataset-tree__empty">{error}</p>}

        {!isLoading && !error && (
          <DatasetTree
            items={items}
            query={search}
            selectedId={selectedId}
            openIds={openIds}
            onToggle={onToggle}
            onSelect={onSelect}
            onContextMenu={onContextMenu}
          />
        )}
      </div>
    </aside>
  )
}
