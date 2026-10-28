import { useMemo } from 'react'
import EquipmentTreeModel from '../model/EquipmentTreeModel'
import strokeBackIcon from '../../../../../assets/global/back.svg'
import equipmentTreeIcon from '../../../../../assets/equipments/tree-equipment.png'
import sensorTreeIcon from '../../../../../assets/equipments/tree-sensor.png'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function EquipmentTree({
  items,
  search,
  selected,
  openIds,
  onToggle,
  onSelect,
}) {
  const { t } = useTranslation()
  const nodes = useMemo(() => {
    const model = new EquipmentTreeModel(items)

    return model.build(search)
  }, [items, search])

  const openIdSet = useMemo(() => new Set(openIds.map(String)), [openIds])

  function renderNodes(treeNodes) {
    return treeNodes.map((node) => (
      <EquipmentTreeItem
        key={`${node.item.type}:${node.item.id}`}
        item={node.item}
        children={renderNodes(node.children)}
        selected={selected}
        isOpen={openIdSet.has(String(node.item.id))}
        forceOpen={Boolean(search.trim())}
        onToggle={onToggle}
        onSelect={onSelect}
      />
    ))
  }

  const tree = renderNodes(nodes)

  if (!tree.length) {
    return (
      <p className="equipment-tree__empty">{t('equipment.sidebar.empty')}</p>
    )
  }

  return <ul className="equipment-tree">{tree}</ul>
}

function EquipmentTreeItem({
  item,
  children,
  selected,
  isOpen,
  forceOpen,
  onToggle,
  onSelect,
}) {
  const { t } = useTranslation()
  const hasChildren = children.length > 0
  const shouldShowChildren = hasChildren && (isOpen || forceOpen)

  const isSelected =
    String(selected?.id) === String(item.id) && selected?.type === item.type

  const icon = item.type === 'equipment' ? equipmentTreeIcon : sensorTreeIcon

  return (
    <li className="equipment-tree__item">
      <div className="equipment-tree__row">
        {hasChildren ? (
          <button
            className="equipment-tree__toggle"
            type="button"
            onClick={() => onToggle(item.id)}
            aria-label={
              shouldShowChildren
                ? t('equipment.sidebar.collapse')
                : t('equipment.sidebar.expand')
            }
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
          onClick={() => onSelect(item)}
        >
          <span className="equipment-tree__avatar">
            <img src={icon} alt="" />
          </span>

          <span>
            <strong>{item.name || t('equipment.sidebar.untitled')}</strong>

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
