import DatasetSummary from '../data/DatasetSummary'

function numberOrNull(value) {
  if (value === null || value === undefined || value === '') {
    return null
  }

  const number = Number(value)

  return Number.isFinite(number) ? number : null
}

export default class DatasetSummaryJSONDecoder {
  static parse(data) {
    const dataset = new DatasetSummary()

    dataset.id = numberOrNull(data?.id)
    dataset.parent = numberOrNull(data?.parent)

    dataset.name = data?.name ?? ''
    dataset.description = data?.description ?? ''

    return dataset
  }
}
