function parseNumber(value) {
  if (value === '-' || value == null || value === '') {
    return null
  }

  const number = Number(value)

  return Number.isFinite(number) ? number : null
}

function createGapValues(values) {
  const gaps = new Array(values.length).fill(null)

  let index = 0

  while (index < values.length) {
    if (values[index] !== null) {
      index += 1
      continue
    }

    const gapStart = index

    while (index < values.length && values[index] === null) {
      index += 1
    }

    const previous = gapStart > 0 ? values[gapStart - 1] : null

    const next = index < values.length ? values[index] : null

    if (previous !== null) {
      gaps[gapStart - 1] = previous

      for (let gapIndex = gapStart; gapIndex < index; gapIndex += 1) {
        gaps[gapIndex] = previous
      }
    }

    if (next !== null) {
      gaps[index] = next
    }
  }

  return gaps
}

export default class DatasetChartModel {
  constructor(rows, proxy) {
    this.rows = Array.isArray(rows) ? rows : []

    this.ids = Array.isArray(proxy?.ids) ? [...proxy.ids] : []

    this.names = Array.isArray(proxy?.names) ? [...proxy.names] : []
  }

  createState(getDefaultParameterName = String) {
    const resolveDefaultParameterName =
      typeof getDefaultParameterName === 'function'
        ? getDefaultParameterName
        : String

    let minimum = Infinity
    let maximum = -Infinity

    const times = this.rows.map((row) => row.time)

    const series = this.ids.map((id, index) => {
      const values = this.rows.map((row) => {
        const value = parseNumber(row[id])

        if (value !== null) {
          minimum = Math.min(minimum, value)

          maximum = Math.max(maximum, value)
        }

        return value
      })

      return {
        id,
        name: this.names[index] || resolveDefaultParameterName(id),
        values,
        gapValues: createGapValues(values),
      }
    })

    return {
      times,
      series,

      minimum: minimum === Infinity ? 0 : minimum,

      maximum: maximum === -Infinity ? 0 : maximum,
    }
  }
}
