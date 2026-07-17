import Loader from '../../../../../shared/ui/loader/Loader'
import EquipmentTree from './EquipmentTree'

export default function EquipmentsSidebar({
  items,
  search,
  selected,
  openIds,
  isLoading,
  error,
  onSearch,
  onToggle,
  onSelect,
  onResizeStart,
}) {
  return (
    <aside className="equipments-sidebar">
      <div
        className="equipments-sidebar__resizer"
        onMouseDown={(event) => {
          event.preventDefault()
          onResizeStart()
        }}
      />

      <input
        className="equipments-search"
        type="search"
        placeholder="Поиск"
        value={search}
        onChange={(event) => onSearch(event.target.value)}
      />

      <div className="equipments-list">
        {isLoading && <Loader />}

        {!isLoading && error && (
          <p className="equipment-tree__empty">{error}</p>
        )}

        {!isLoading && !error && (
          <EquipmentTree
            items={items}
            search={search}
            selected={selected}
            openIds={openIds}
            onToggle={onToggle}
            onSelect={onSelect}
          />
        )}
      </div>
    </aside>
  )
}
