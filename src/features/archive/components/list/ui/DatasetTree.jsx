import { useMemo } from 'react'
import strokeBackIcon from '../../../../../assets/global/back.svg'
import archiveParentIcon from '../../../../../assets/archive/tree-root.png'
import archiveChildIcon from '../../../../../assets/archive/tree-item.png'
import DatasetTreeModel from '../model/DatasetTreeModel'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function DatasetTree({
  items,
  query,
  selectedId,
  openIds,
  onToggle,
  onSelect,
  onContextMenu,
}) {
  const { t } = useTranslation()
  const tree = useMemo(
    () => new DatasetTreeModel(items).build(query),
    [items, query],
  )

  const openIdSet = useMemo(() => new Set(openIds.map(String)), [openIds])

  const isSearchActive = Boolean(query.trim())

  if (!tree.length) {
    return <p className="dataset-tree__empty">{t('archive.sidebar.empty')}</p>
  }

  return (
    <ul className="dataset-tree">
      {tree.map((node) => (
        <DatasetTreeItem
          key={node.item.id}
          node={node}
          selectedId={selectedId}
          openIdSet={openIdSet}
          isSearchActive={isSearchActive}
          onToggle={onToggle}
          onSelect={onSelect}
          onContextMenu={onContextMenu}
        />
      ))}
    </ul>
  )
}

function DatasetTreeItem({
  node,
  selectedId,
  openIdSet,
  isSearchActive,
  onToggle,
  onSelect,
  onContextMenu,
}) {
  const { t } = useTranslation()
  const { item, children } = node

  const hasChildren = children.length > 0

  const isOpen = isSearchActive || openIdSet.has(String(item.id))

  const isSelected = String(selectedId) === String(item.id)

  const isRootItem = item.parent == null || Number(item.parent) === 0

  const treeIcon = isRootItem ? archiveParentIcon : archiveChildIcon

  return (
    <li>
      <div className="dataset-tree__row">
        {hasChildren ? (
          <button
            className="dataset-tree__toggle"
            type="button"
            aria-expanded={isOpen}
            aria-label={
              isOpen
                ? t('archive.sidebar.collapse')
                : t('archive.sidebar.expand')
            }
            onClick={() => onToggle(item.id)}
          >
            <img
              className={
                isOpen
                  ? 'dataset-tree__toggle-icon dataset-tree__toggle-icon--open'
                  : 'dataset-tree__toggle-icon'
              }
              src={strokeBackIcon}
              alt=""
            />
          </button>
        ) : (
          <span className="dataset-tree__toggle" />
        )}

        <button
          className={
            isSelected
              ? 'dataset-tree__content dataset-tree__content--active'
              : 'dataset-tree__content'
          }
          type="button"
          onClick={() => onSelect(item)}
          onContextMenu={(event) => {
            event.preventDefault()
            event.stopPropagation()

            onContextMenu(event, item)
          }}
        >
          <span className="dataset-tree__avatar">
            <img src={treeIcon} alt="" />
          </span>

          <strong>{item.name || t('archive.sidebar.untitled')}</strong>
        </button>
      </div>

      {hasChildren && (
        <div
          className={
            isOpen
              ? 'dataset-tree__children-wrap dataset-tree__children-wrap--open'
              : 'dataset-tree__children-wrap'
          }
        >
          <ul className="dataset-tree__children">
            {children.map((child) => (
              <DatasetTreeItem
                key={child.item.id}
                node={child}
                selectedId={selectedId}
                openIdSet={openIdSet}
                isSearchActive={isSearchActive}
                onToggle={onToggle}
                onSelect={onSelect}
                onContextMenu={onContextMenu}
              />
            ))}
          </ul>
        </div>
      )}
    </li>
  )
}
