import Loader from '../../../../../shared/ui/loader/Loader'
import DatasetTree from './DatasetTree'
import { useTranslation } from '../../../../../shared/lib/localization'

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
  const { t } = useTranslation()
  const errorKeys = {
    listLoad: 'archive.errors.listLoad',
    unitRequired: 'archive.errors.unitRequired',
  }

  const errorText =
    error?.message || t(errorKeys[error?.code] || 'archive.errors.listLoad')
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
        placeholder={t('archive.sidebar.searchPlaceholder')}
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

        {!isLoading && error && (
          <p className="dataset-tree__empty">{errorText}</p>
        )}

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
