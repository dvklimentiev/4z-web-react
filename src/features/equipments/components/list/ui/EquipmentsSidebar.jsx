import Loader from '../../../../../shared/ui/loader/Loader'
import EquipmentTree from './EquipmentTree'
import { useTranslation } from '../../../../../shared/lib/localization'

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
  const { t } = useTranslation()

  const errorKeys = {
    treeLoad: 'equipment.errors.treeLoad',
    unitRequired: 'equipment.errors.unitRequired',
    userRequired: 'equipment.errors.userRequired',
  }

  const errorText =
    error?.message || t(errorKeys[error?.code] || 'equipment.errors.treeLoad')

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
        placeholder={t('equipment.sidebar.searchPlaceholder')}
        value={search}
        onChange={(event) => onSearch(event.target.value)}
      />

      <div className="equipments-list">
        {isLoading && <Loader />}

        {!isLoading && error && (
          <p className="equipment-tree__empty">{errorText}</p>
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
