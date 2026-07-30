const ROOT_KEY = '__root__'

export default class EquipmentTreeModel {
  constructor(items = []) {
    this.items = Array.isArray(items) ? items : []
  }

  getParentKey(parent) {
    return parent == null ? ROOT_KEY : String(parent)
  }

  matchesSearch(item, search) {
    return [item.name, item.description]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(search))
  }

  build(search = '') {
    const normalizedSearch = search.trim().toLowerCase()
    const itemById = new Map()

    this.items.forEach((item) => {
      itemById.set(String(item.id), item)
    })

    const visibleIds = this.createVisibleIds(normalizedSearch, itemById)

    const visibleItems = normalizedSearch
      ? this.items.filter((item) => visibleIds.has(String(item.id)))
      : this.items

    const childrenByParent = new Map()

    visibleItems.forEach((item) => {
      const parentKey = this.getParentKey(item.parent)
      const children = childrenByParent.get(parentKey) || []

      children.push(item)
      childrenByParent.set(parentKey, children)
    })

    return this.buildChildren(childrenByParent, null)
  }

  createVisibleIds(search, itemById) {
    if (!search) {
      return new Set(this.items.map((item) => String(item.id)))
    }

    const visibleIds = new Set()

    this.items.forEach((item) => {
      if (!this.matchesSearch(item, search)) {
        return
      }

      visibleIds.add(String(item.id))

      let parent = item.parent

      while (parent != null) {
        const parentKey = String(parent)

        visibleIds.add(parentKey)
        parent = itemById.get(parentKey)?.parent
      }
    })

    return visibleIds
  }

  buildChildren(childrenByParent, parent) {
    const parentKey = this.getParentKey(parent)
    const items = childrenByParent.get(parentKey) || []

    return items.map((item) => ({
      item,
      children: this.buildChildren(childrenByParent, item.id),
    }))
  }
}
