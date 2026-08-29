import MalfunctionTypeJSONDecoder from '../coder/MalfunctionTypeJSONDecoder'
import MalfunctionTypeFilter from '../filter/MalfunctionTypeFilter'

function isPlainObject(value) {
  if (!value || typeof value !== 'object') {
    return false
  }

  const prototype = Object.getPrototypeOf(value)

  return prototype === Object.prototype || prototype === null
}

function normalizeId(value) {
  const id = Number(value)

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('Invalid malfunction type id.')
  }

  return id
}

function toArray(value) {
  if (Array.isArray(value)) {
    return value
  }

  if (!value || typeof value !== 'object') {
    return []
  }

  return Object.values(value)
}

export default class MalfunctionTypesManager {
  constructor(remoteAPI) {
    const requiredMethods = ['find', 'get', 'create', 'update', 'remove']

    const isValidRemoteAPI = requiredMethods.every(
      (method) => typeof remoteAPI?.[method] === 'function',
    )

    if (!isValidRemoteAPI) {
      throw new Error('Invalid malfunction types remote API.')
    }

    this.remoteAPI = remoteAPI
  }

  async find(filter) {
    if (!(filter instanceof MalfunctionTypeFilter)) {
      throw new Error('Invalid malfunction type filter.')
    }

    const rows = await this.remoteAPI.find(filter.data)

    return toArray(rows)
      .map((row) => MalfunctionTypeJSONDecoder.parse(row))
      .filter((type) => !type.deleted)
  }

  async get(id) {
    const row = await this.remoteAPI.get({
      id: normalizeId(id),
    })

    return MalfunctionTypeJSONDecoder.parse(row)
  }

  async create(data) {
    if (!isPlainObject(data)) {
      throw new Error('Invalid malfunction type data.')
    }

    if ('id' in data) {
      throw new Error('Malfunction type id is not allowed when creating.')
    }

    const result = await this.remoteAPI.create({ ...data })

    const createdId = result?.insertId ?? result?.id ?? result

    return normalizeId(createdId)
  }

  update(request) {
    if (!isPlainObject(request)) {
      throw new Error('Invalid malfunction type update request.')
    }

    const id = normalizeId(request.id)

    if (!isPlainObject(request.attr)) {
      throw new Error('Invalid malfunction type attributes.')
    }

    return this.remoteAPI.update({
      id,
      attr: { ...request.attr },
    })
  }

  remove(id) {
    return this.remoteAPI.remove({
      id: normalizeId(id),
    })
  }
}
