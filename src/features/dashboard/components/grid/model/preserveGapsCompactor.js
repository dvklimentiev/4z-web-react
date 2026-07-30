import { cloneLayout, collides } from 'react-grid-layout'

function compareItems(first, second) {
  return first.y - second.y || first.x - second.x
}

function moveBelowCollisions(item, placedItems) {
  let collision = placedItems.find((placedItem) => collides(item, placedItem))

  while (collision) {
    item.y = collision.y + collision.h

    collision = placedItems.find((placedItem) => collides(item, placedItem))
  }
}

const preserveGapsCompactor = {
  type: 'vertical',
  allowOverlap: false,

  compact(layout) {
    const result = cloneLayout(layout)

    const staticItems = result.filter((item) => item.static).sort(compareItems)

    const movableItems = result
      .filter((item) => !item.static)
      .sort(compareItems)

    const placedItems = [...staticItems]

    movableItems.forEach((item) => {
      moveBelowCollisions(item, placedItems)
      item.moved = false
      placedItems.push(item)
    })

    return result
  },
}

export default preserveGapsCompactor
