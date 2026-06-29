import { useMemo, useState } from 'react'
import strokeBackIcon from '../../../assets/img/svg/stroke-back.svg'
import archiveParentIcon from '../../../assets/img/svg/arhive-parent.png'
import archiveChildIcon from '../../../assets/img/svg/archive-child.png'

const ROOT_KEY = '__root__'
const STORAGE_KEY = 'archive.openIds'

function getParentKey(parent) {
  return parent == null || Number(parent) === 0 ? ROOT_KEY : String(parent)
}

function getInitialOpenIds() {
  try {
    return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'))
  } catch {
    return new Set()
  }
}

export default function DatasetTree({
  items,
  query,
  selectedId,
  onSelect,
  onContextMenu,
}) {
  const normalizedQuery = query.trim().toLowerCase()
  const [openIds, setOpenIds] = useState(getInitialOpenIds)

  const childrenByParent = useMemo(() => {
    const result = new Map()

    items.forEach((item) => {
      const key = getParentKey(item.parent)
      const children = result.get(key) || []

      children.push(item)
      result.set(key, children)
    })

    if (!normalizedQuery) {
      return result
    }

    const itemById = new Map(items.map((item) => [String(item.id), item]))
    const visibleIds = new Set()

    items.forEach((item) => {
      const matches = item.name?.toLowerCase().includes(normalizedQuery)

      if (!matches) return

      visibleIds.add(String(item.id))

      let parent = item.parent

      while (parent != null) {
        visibleIds.add(String(parent))
        parent = itemById.get(String(parent))?.parent
      }
    })

    const filteredResult = new Map()

    items
      .filter((item) => visibleIds.has(String(item.id)))
      .forEach((item) => {
        const key = getParentKey(item.parent)
        const children = filteredResult.get(key) || []

        children.push(item)
        filteredResult.set(key, children)
      })

    return filteredResult
  }, [items, normalizedQuery])

  function handleToggle(id) {
    setOpenIds((current) => {
      const next = new Set(current)
      const key = String(id)

      if (next.has(key)) {
        next.delete(key)
      } else {
        next.add(key)
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]))
      return next
    })
  }

  function renderChildren(parent = null) {
    return (childrenByParent.get(getParentKey(parent)) || []).map((item) => (
      <DatasetTreeItem
        key={item.id}
        item={item}
        children={renderChildren(item.id)}
        selectedId={selectedId}
        onToggle={handleToggle}
        onSelect={onSelect}
        isOpen={Boolean(normalizedQuery) || openIds.has(String(item.id))}
        onContextMenu={onContextMenu}
      />
    ))
  }

  const tree = renderChildren()

  if (!tree.length) {
    return <p className="dataset-tree__empty">Наборы данных отсутствуют</p>
  }

  return <ul className="dataset-tree">{tree}</ul>
}

function DatasetTreeItem({
  item,
  children,
  selectedId,
  isOpen,
  onToggle,
  onSelect,
  onContextMenu,
}) {
  const hasChildren = children.length > 0
  const isSelected = selectedId === item.id
  const isRootItem = item.parent == null || Number(item.parent) === 0
  const treeIcon = isRootItem ? archiveParentIcon : archiveChildIcon

  return (
    <li>
      <div className="dataset-tree__row">
        {hasChildren ? (
          <button
            className="dataset-tree__toggle"
            type="button"
            onClick={() => onToggle(item.id)}
            aria-expanded={isOpen}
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

          <strong>{item.name || 'Без названия'}</strong>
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
          <ul className="dataset-tree__children">{children}</ul>
        </div>
      )}
    </li>
  )
}
