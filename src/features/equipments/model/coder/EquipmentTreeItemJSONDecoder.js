import EquipmentTreeItem from '../data/EquipmentTreeItem'

export default class EquipmentTreeItemJSONDecoder {
  static parse(data) {
    const item = new EquipmentTreeItem()

    item.id = data?.id ?? null
    item.parent = data?.parent ?? null
    item.name = data?.name ?? ''
    item.description = data?.description ?? ''
    item.type = data?.type ?? null

    return item
  }
}
