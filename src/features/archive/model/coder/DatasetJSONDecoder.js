import Dataset from '../data/Dataset'
import DatasetProxyJSONDecoder from './DatasetProxyJSONDecoder'

function numberOrNull(value) {
  if (value === null || value === undefined || value === '') {
    return null
  }

  const number = Number(value)

  return Number.isFinite(number) ? number : null
}

export default class DatasetJSONDecoder {
  static parse(data) {
    const dataset = new Dataset()

    dataset.id = numberOrNull(data?.id)
    dataset.parent = numberOrNull(data?.parent)
    dataset.unit = numberOrNull(data?.unit)

    dataset.name = data?.name ?? ''
    dataset.description = data?.description ?? ''

    dataset.author = numberOrNull(data?.author_id ?? data?.author)
    dataset.authorName = data?.author_name ?? ''
    dataset.authorEmail = data?.author_email ?? ''
    dataset.authorJob = data?.author_job ?? ''

    dataset.createdAt = data?.create ?? data?.createdAt ?? null
    dataset.updatedAt = data?.update ?? data?.updatedAt ?? null

    dataset.proxy = DatasetProxyJSONDecoder.parse(data?.proxy)

    return dataset
  }
}
