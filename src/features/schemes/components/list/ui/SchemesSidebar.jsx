import Loader from '../../../../../shared/ui/loader/Loader'
import SchemeTree from './SchemeTree'

export default function SchemesSidebar({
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
    <aside className="schemes-sidebar">
      <div
        className="schemes-sidebar__resizer"
        onMouseDown={(event) => {
          event.preventDefault()
          onResizeStart()
        }}
      />

      <input
        className="schemes-search"
        type="search"
        placeholder="Поиск"
        value={search}
        onChange={(event) => onSearch(event.target.value)}
      />

      <div
        className="schemes-list"
        onContextMenu={(event) => {
          event.preventDefault()
          onContextMenu?.(event)
        }}
      >
        {isLoading && <Loader />}

        {!isLoading && error && <p className="scheme-tree__empty">{error}</p>}

        {!isLoading && !error && (
          <SchemeTree
            items={items}
            search={search}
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
