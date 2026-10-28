import Loader from '../../../../../shared/ui/loader/Loader'
import SchemeTree from './SchemeTree'
import { useTranslation } from '../../../../../shared/lib/localization'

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
  const { t } = useTranslation()

  const errorKeys = {
    listLoad: 'schemes.errors.listLoad',
    unitRequired: 'schemes.errors.unitRequired',
  }

  const errorText =
    error?.message || t(errorKeys[error?.code] || 'schemes.errors.listLoad')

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
        placeholder={t('schemes.sidebar.searchPlaceholder')}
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

        {!isLoading && error && (
          <p className="scheme-tree__empty">{errorText}</p>
        )}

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
