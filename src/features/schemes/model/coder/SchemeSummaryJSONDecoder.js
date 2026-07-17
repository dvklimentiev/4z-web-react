import SchemeSummary from '../data/SchemeSummary'

function numberOrNull(value) {
  if (value === null || value === undefined || value === '') {
    return null
  }

  const number = Number(value)

  return Number.isFinite(number) ? number : null
}

export default class SchemeSummaryJSONDecoder {
  static parse(data) {
    const scheme = new SchemeSummary()

    scheme.id = numberOrNull(data?.id)
    scheme.parent = numberOrNull(data?.parent)
    scheme.name = data?.name ?? ''
    scheme.description = data?.description ?? ''

    return scheme
  }
}
