import DatasetJSONDecoder from '../coder/DatasetJSONDecoder'
import DatasetJSONEncoder from '../coder/DatasetJSONEncoder'
import DatasetProxyJSONEncoder from '../coder/DatasetProxyJSONEncoder'
import DatasetSummaryJSONDecoder from '../coder/DatasetSummaryJSONDecoder'
import DatasetsFilterJSONEncoder from '../coder/DatasetsFilterJSONEncoder'
import Dataset from '../data/Dataset'
import DatasetProxy from '../data/DatasetProxy'
import DatasetsFilter from '../filter/DatasetsFilter'

function toArray(data) {
  return Array.isArray(data) ? data : Object.values(data || {})
}

function getSingleRecord(data) {
  if (Array.isArray(data)) {
    return data[0] ?? null
  }

  if (!data || typeof data !== 'object') {
    return null
  }

  if ('id' in data || 'name' in data) {
    return data
  }

  return Object.values(data)[0] ?? null
}

function getDatasetId(value) {
  const id = Number(value)

  if (!Number.isFinite(id) || id <= 0) {
    throw new Error('Invalid dataset id.')
  }

  return id
}

function getRequiredId(value, field) {
  const id = Number(value)

  if (!Number.isFinite(id) || id <= 0) {
    throw new Error(`Dataset ${field} is required.`)
  }

  return id
}

function getDatasetName(value) {
  const name = typeof value === 'string' ? value.trim() : ''

  if (!name) {
    throw new Error('Dataset name is required.')
  }

  return name
}

function validateDataset(dataset) {
  if (!(dataset instanceof Dataset)) {
    throw new Error('Dataset must be a Dataset.')
  }
}

export default class ArchiveManager {
  constructor(remoteAPI) {
    if (
      !remoteAPI ||
      typeof remoteAPI.find !== 'function' ||
      typeof remoteAPI.get !== 'function' ||
      typeof remoteAPI.getValues !== 'function' ||
      typeof remoteAPI.create !== 'function' ||
      typeof remoteAPI.update !== 'function' ||
      typeof remoteAPI.remove !== 'function'
    ) {
      throw new Error('Invalid archive remote API.')
    }

    this.remoteAPI = remoteAPI
  }

  async find(filter) {
    if (!(filter instanceof DatasetsFilter)) {
      throw new Error('Filter must be a DatasetsFilter.')
    }

    const request = DatasetsFilterJSONEncoder.default(filter)
    const data = await this.remoteAPI.find(request)

    return toArray(data).map((item) => DatasetSummaryJSONDecoder.parse(item))
  }

  async get(id) {
    const datasetId = getDatasetId(id)
    const data = await this.remoteAPI.get(datasetId)
    const record = getSingleRecord(data)

    if (!record) {
      throw new Error('Dataset not found.')
    }

    return DatasetJSONDecoder.parse(record)
  }

  async getValues(proxy) {
    if (!(proxy instanceof DatasetProxy)) {
      throw new Error('Proxy must be a DatasetProxy.')
    }

    if (!proxy.ids.length) {
      return []
    }

    const request = DatasetProxyJSONEncoder.default(proxy)
    const data = await this.remoteAPI.getValues(request)

    return [...toArray(data)].reverse()
  }

  create(dataset) {
    validateDataset(dataset)

    const unit = getRequiredId(dataset.unit, 'unit')
    const author = getRequiredId(dataset.author, 'author')

    const encoded = DatasetJSONEncoder.default(dataset)

    delete encoded.id

    return this.remoteAPI.create({
      ...encoded,
      unit,
      author,
      name: getDatasetName(dataset.name),
      description:
        typeof dataset.description === 'string'
          ? dataset.description.trim()
          : '',
    })
  }

  updateProfile(dataset) {
    validateDataset(dataset)

    return this.remoteAPI.update(getDatasetId(dataset.id), {
      name: getDatasetName(dataset.name),
      description:
        typeof dataset.description === 'string'
          ? dataset.description.trim()
          : '',
    })
  }

  updateProxy(id, proxy) {
    if (!(proxy instanceof DatasetProxy)) {
      throw new Error('Proxy must be a DatasetProxy.')
    }

    const encoded = DatasetProxyJSONEncoder.default(proxy)

    return this.remoteAPI.update(getDatasetId(id), {
      proxy: JSON.stringify(encoded),
    })
  }

  remove(id) {
    return this.remoteAPI.remove(getDatasetId(id))
  }
}
