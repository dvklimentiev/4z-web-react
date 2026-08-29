import { useMemo } from 'react'
import SchemeTreeModel from '../model/SchemeTreeModel'
import strokeBackIcon from '../../../../../assets/global/back.svg'
import equipmentSchemesTreeIcon from '../../../../../assets/schemes/tree-root.png'
import schemesTreeIcon from '../../../../../assets/schemes/tree-item.png'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function SchemeTree({
  items,
  search,
  selectedId,
  openIds,
  onToggle,
  onSelect,
  onContextMenu,
}) {
  const { t } = useTranslation()
  const normalizedSearch = String(search || '').trim()

  const nodes = useMemo(() => {
    const model = new SchemeTreeModel(items)

    return model.build(normalizedSearch)
  }, [items, normalizedSearch])

  const openIdSet = useMemo(() => new Set(openIds.map(String)), [openIds])

  function renderNodes(treeNodes) {
    return treeNodes.map((node) => (
      <SchemeTreeItem
        key={node.item.id}
        t={t}
        item={node.item}
        children={renderNodes(node.children)}
        selectedId={selectedId}
        isOpen={openIdSet.has(String(node.item.id))}
        forceOpen={Boolean(normalizedSearch)}
        onToggle={onToggle}
        onSelect={onSelect}
        onContextMenu={onContextMenu}
      />
    ))
  }

  const tree = renderNodes(nodes)

  if (!tree.length) {
    return <p className="scheme-tree__empty">{t('schemes.sidebar.empty')}</p>
  }

  return <ul className="scheme-tree">{tree}</ul>
}

function SchemeTreeItem({
  t,
  item,
  children,
  selectedId,
  isOpen,
  forceOpen,
  onToggle,
  onSelect,
  onContextMenu,
}) {
  const hasChildren = children.length > 0
  const shouldShowChildren = hasChildren && (isOpen || forceOpen)
  const isSelected = String(selectedId) === String(item.id)
  const isRootItem = item.parent == null

  const treeIcon = isRootItem ? equipmentSchemesTreeIcon : schemesTreeIcon

  return (
    <li>
      <div className="scheme-tree__row">
        {hasChildren ? (
          <button
            className="scheme-tree__toggle"
            type="button"
            onClick={() => onToggle(item.id)}
            aria-label={
              shouldShowChildren
                ? t('schemes.sidebar.collapse')
                : t('schemes.sidebar.expand')
            }
            aria-expanded={shouldShowChildren}
          >
            <img
              className={
                shouldShowChildren
                  ? 'scheme-tree__toggle-icon scheme-tree__toggle-icon--open'
                  : 'scheme-tree__toggle-icon'
              }
              src={strokeBackIcon}
              alt=""
            />
          </button>
        ) : (
          <span className="scheme-tree__toggle" />
        )}

        <button
          className={
            isSelected
              ? 'scheme-tree__content scheme-tree__content--active'
              : 'scheme-tree__content'
          }
          type="button"
          onClick={() => onSelect(item)}
          onContextMenu={(event) => {
            event.preventDefault()
            event.stopPropagation()

            onSelect(item)
            onContextMenu?.(event, item)
          }}
        >
          <span className="scheme-tree__avatar">
            <img src={treeIcon} alt="" />
          </span>

          <span>
            <strong>{item.name || t('schemes.sidebar.untitled')}</strong>
          </span>
        </button>
      </div>

      {hasChildren && (
        <div
          className={
            shouldShowChildren
              ? 'scheme-tree__children-wrap scheme-tree__children-wrap--open'
              : 'scheme-tree__children-wrap'
          }
        >
          <ul className="scheme-tree__children">{children}</ul>
        </div>
      )}
    </li>
  )
}
