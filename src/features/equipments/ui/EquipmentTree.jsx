import { useMemo, useState } from 'react'
import strokeBackIcon from '../../../assets/img/svg/stroke-back.svg'
import equipmentTreeIcon from '../../../assets/img/svg/equipment-icon-tree.png'
import sensorTreeIcon from '../../../assets/img/svg/sensor-icon-tree.png'

const ROOT_KEY = '__root__'

const STORAGE_KEY = 'equipments.openIds'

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
  return [item.name, item.description]
    .filter(Boolean)
    .some((value) => value.toLowerCase().includes(query))
}

export default function EquipmentTree({ items, query, selectedId, onSelect }) {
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

  const { childrenByParent, equipmentIds } = useMemo(() => {
    const fullChildren = new Map()
    const itemById = new Map()

    items.forEach((item) => {
      itemById.set(String(item.id), item)

      const key = getParentKey(item.parent)
      const children = fullChildren.get(key) || []

      children.push(item)
      fullChildren.set(key, children)
    })

    const equipmentIds = new Set(
      items
        .filter(
          (item) => item.parent == null || fullChildren.has(String(item.id)),
        )
        .map((item) => String(item.id)),
    )

    if (!normalizedQuery) {
      return { childrenByParent: fullChildren, equipmentIds }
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

    return { childrenByParent: filteredChildren, equipmentIds }
  }, [items, normalizedQuery])

  function renderChildren(parent = null) {
    return (childrenByParent.get(getParentKey(parent)) || []).map((item) => (
      <EquipmentTreeItem
        key={item.id}
        item={item}
        children={renderChildren(item.id)}
        selectedId={selectedId}
        onSelect={onSelect}
        isEquipment={equipmentIds.has(String(item.id))}
        forceOpen={Boolean(normalizedQuery)}
        isOpen={openIds.has(String(item.id))}
        onToggle={handleToggle}
      />
    ))
  }

  const tree = renderChildren()

  if (!tree.length) {
    return <p className="equipment-tree__empty">Ничего не найдено</p>
  }

  return <ul className="equipment-tree">{tree}</ul>
}

function EquipmentTreeItem({
  item,
  children,
  selectedId,
  onSelect,
  isEquipment,
  forceOpen,
  isOpen,
  onToggle,
}) {
  const hasChildren = children.length > 0
  const isSelected = selectedId === item.id
  const shouldShowChildren = hasChildren && (isOpen || forceOpen)

  return (
    <li className="equipment-tree__item">
      <div className="equipment-tree__row">
        {hasChildren ? (
          <button
            className="equipment-tree__toggle"
            type="button"
            onClick={() => onToggle(item.id)}
            aria-label={isOpen ? 'Свернуть' : 'Развернуть'}
            aria-expanded={shouldShowChildren}
          >
            <img
              className={
                shouldShowChildren
                  ? 'equipment-tree__toggle-icon equipment-tree__toggle-icon--open'
                  : 'equipment-tree__toggle-icon'
              }
              src={strokeBackIcon}
              alt=""
            />
          </button>
        ) : (
          <span className="equipment-tree__toggle" />
        )}

        <button
          className={
            isSelected
              ? 'equipment-tree__content equipment-tree__content--active'
              : 'equipment-tree__content'
          }
          type="button"
          onClick={() => onSelect(item, isEquipment ? 'equipment' : 'sensor')}
        >
          {/* <span className="equipment-tree__avatar">
            {item.name?.trim().charAt(0).toUpperCase() || '?'}
          </span> */}
          <span className="equipment-tree__avatar">
            <img
              src={isEquipment ? equipmentTreeIcon : sensorTreeIcon}
              alt=""
            />
          </span>

          <span>
            <strong>{item.name || 'Без названия'}</strong>
            {item.description && <small>{item.description}</small>}
          </span>
        </button>
      </div>

      {hasChildren && (
        <div
          className={
            shouldShowChildren
              ? 'equipment-tree__children-wrap equipment-tree__children-wrap--open'
              : 'equipment-tree__children-wrap'
          }
        >
          <ul className="equipment-tree__children">{children}</ul>
        </div>
      )}
    </li>
  )
}
