import MaintenanceStatus from '../../../model/data/MaintenanceStatus'

export function readDate(value) {
  if (!value) return null

  const source =
    typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
      ? value + 'T00:00:00'
      : value

  const date = new Date(source)

  return Number.isNaN(date.getTime()) ? null : date
}

export function filterItems(items, filters) {
  const invalidRange = Boolean(
    filters.from && filters.to && filters.from > filters.to,
  )

  const search = filters.search.trim().toLowerCase()

  return items.filter((item) => {
    if (invalidRange) return false

    if (
      search &&
      !String(item.name || '')
        .toLowerCase()
        .includes(search)
    ) {
      return false
    }

    if (filters.type && Number(item.type) !== Number(filters.type)) {
      return false
    }

    if (
      filters.status &&
      (item.status ?? MaintenanceStatus.UPCOMING) !== filters.status
    ) {
      return false
    }

    if (filters.from || filters.to) {
      const date = readDate(item.date)

      if (!date) return false

      const day = [
        String(date.getFullYear()).padStart(4, '0'),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0'),
      ].join('-')

      if (filters.from && day < filters.from) return false
      if (filters.to && day > filters.to) return false
    }

    return true
  })
}
