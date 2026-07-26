const ROOT_KEY = '__root__'

export default class DatasetTreeModel {
  constructor(items = []) {
    this.items = Array.isArray(items) ? items : []
  }

  getParentKey(parent) {
    return parent == null || Number(parent) === 0 ? ROOT_KEY : String(parent)
  }

  matchesQuery(item, query) {
    return String(item.name || '')
      .toLowerCase()
      .includes(query)
  }

  build(query = '') {
    const normalizedQuery = query.trim().toLowerCase()
    const itemById = new Map()

    this.items.forEach((item) => {
      itemById.set(String(item.id), item)
    })

    const visibleIds = this.createVisibleIds(normalizedQuery, itemById)

    const visibleItems = normalizedQuery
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

  createVisibleIds(query, itemById) {
    if (!query) {
      return new Set(this.items.map((item) => String(item.id)))
    }

    const visibleIds = new Set()

    this.items.forEach((item) => {
      if (!this.matchesQuery(item, query)) {
        return
      }

      visibleIds.add(String(item.id))

      let parent = item.parent

      while (parent != null && Number(parent) !== 0) {
        const parentId = String(parent)

        visibleIds.add(parentId)
        parent = itemById.get(parentId)?.parent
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

  getOrdered(query = '') {
    const result = []

    function walk(nodes) {
      nodes.forEach((node) => {
        result.push(node.item)
        walk(node.children)
      })
    }

    walk(this.build(query))

    return result
  }
}
