function parseObject(value, fallback) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value
  }

  try {
    const parsed = JSON.parse(value || '')

    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed
      : fallback
  } catch {
    return fallback
  }
}

function normalizeValue(item) {
  if (item.type === 'float') {
    const value = Number.parseFloat(item.value)

    return Number.isNaN(value) ? 0 : value
  }

  if (item.type === 'int' || item.type === 'word') {
    const value = Number.parseInt(item.value, 10)

    return Number.isNaN(value) ? 0 : value
  }

  if (item.type === 'bool') {
    return item.value === true || item.value === 1 || item.value === '1'
  }

  return item.value
}

export default class SchemeViewerModel {
  constructor(proxy) {
    this.rowsByParameterId = this.createRowsByParameterId(proxy)
  }

  createRowsByParameterId(proxy) {
    const result = new Map()
    const proxyData = parseObject(proxy, {})

    Object.entries(proxyData).forEach(([nodeKey, nodeProxy]) => {
      const nodeName = nodeProxy?.name || nodeKey
      const incoming = Array.isArray(nodeProxy?.incoming)
        ? nodeProxy.incoming
        : []

      incoming.forEach((item) => {
        if (item.parameterId === null || item.parameterId === undefined) {
          return
        }

        const id = String(item.parameterId)
        const rows = result.get(id) ?? []

        rows.push({
          node: nodeName,
          parameter: item.parameter,
        })

        result.set(id, rows)
      })
    })

    return result
  }

  getParameterIds() {
    return [...this.rowsByParameterId.keys()]
  }

  parseSchemeData(model) {
    return parseObject(model, {
      nodes: [],
    })
  }

  createValueRows(values) {
    if (!Array.isArray(values)) {
      return []
    }

    return values.flatMap((item) => {
      const data = item?.__data ?? item
      const id = String(data?.id ?? data?.parameterId ?? '')
      const mappedRows = this.rowsByParameterId.get(id)

      if (!mappedRows) {
        return []
      }

      return mappedRows.map((row) => ({
        ...row,
        value: normalizeValue(data),
      }))
    })
  }
}
