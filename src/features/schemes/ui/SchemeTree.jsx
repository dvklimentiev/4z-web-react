import { useMemo, useState } from 'react'
import strokeBackIcon from '../../../assets/img/svg/stroke-back.svg'
import equipmentSchemesTreeIcon from '../../../assets/img/svg/equipmentSchemes-icon-tree.png'
import schemesTreeIcon from '../../../assets/img/svg/schemes-icon-tree.png'

const ROOT_KEY = '__root__'
const STORAGE_KEY = 'schemes.openIds'

function getInitialOpenIds() {
  try {
    return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'))
  } catch {
    return new Set()
  }
}

function getParentKey(parent) {
  return parent == null ? ROOT_KEY : String(parent)
}

function matchesQuery(item, query) {
  return [item.name]
    .filter(Boolean)
    .some((value) => value.toLowerCase().includes(query))
}

export default function SchemeTree({
  items,
  query,
  selectedId,
  onSelect,
  onContextMenu,
}) {
  const normalizedQuery = query.trim().toLowerCase()

  const [openIds, setOpenIds] = useState(getInitialOpenIds)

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

  const childrenByParent = useMemo(() => {
    const fullChildren = new Map()
    const itemById = new Map()

    items.forEach((item) => {
      itemById.set(String(item.id), item)

      const key = getParentKey(item.parent)
      const children = fullChildren.get(key) || []

      children.push(item)
      fullChildren.set(key, children)
    })

    if (!normalizedQuery) {
      return fullChildren
    }

    const visibleIds = new Set()

    items.forEach((item) => {
      if (!matchesQuery(item, normalizedQuery)) {
        return
      }

      visibleIds.add(String(item.id))

      let parent = item.parent

      while (parent != null) {
        visibleIds.add(String(parent))
        parent = itemById.get(String(parent))?.parent
      }
    })

    const filteredChildren = new Map()

    items
      .filter((item) => visibleIds.has(String(item.id)))
      .forEach((item) => {
        const key = getParentKey(item.parent)
        const children = filteredChildren.get(key) || []

        children.push(item)
        filteredChildren.set(key, children)
      })

    return filteredChildren
  }, [items, normalizedQuery])

  function renderChildren(parent = null) {
    return (childrenByParent.get(getParentKey(parent)) || []).map((item) => (
      <SchemeTreeItem
        key={item.id}
        item={item}
        children={renderChildren(item.id)}
        selectedId={selectedId}
        onSelect={onSelect}
        forceOpen={Boolean(normalizedQuery)}
        onContextMenu={onContextMenu}
        isOpen={openIds.has(String(item.id))}
        onToggle={handleToggle}
      />
    ))
  }

  const tree = renderChildren()

  if (!tree.length) {
    return <p className="scheme-tree__empty">Ничего не найдено</p>
  }

  return <ul className="scheme-tree">{tree}</ul>
}

function SchemeTreeItem({
  item,
  children,
  selectedId,
  onSelect,
  onContextMenu,
  forceOpen,
  isOpen,
  onToggle,
}) {
  const hasChildren = children.length > 0
  const isSelected = selectedId === item.id
  const shouldShowChildren = hasChildren && (isOpen || forceOpen)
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
            aria-label={isOpen ? 'Свернуть' : 'Развернуть'}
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
            onContextMenu(event, item)
          }}
        >
          {/* <span className="scheme-tree__avatar">
            {item.name?.trim().charAt(0).toUpperCase() || '?'}
          </span> */}
          <span className="scheme-tree__avatar">
            <img src={treeIcon} alt="" />
          </span>

          <span>
            <strong>{item.name || 'Без названия'}</strong>
            {/* {item.description && <small>{item.description}</small>} */}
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
