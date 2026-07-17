import SchemeJSONDecoder from '../coder/SchemeJSONDecoder'
import SchemeSummaryJSONDecoder from '../coder/SchemeSummaryJSONDecoder'
import SchemesFilterJSONEncoder from '../coder/SchemesFilterJSONEncoder'
import SchemesFilter from '../filter/SchemesFilter'
import SchemeJSONEncoder from '../coder/SchemeJSONEncoder'
import Scheme from '../data/Scheme'

function toArray(data) {
  return Array.isArray(data) ? data : Object.values(data || {})
}

function getSchemeId(value) {
  const id = Number(value)

  if (!Number.isFinite(id) || id <= 0) {
    throw new Error('Invalid scheme id.')
  }

  return id
}

function validateScheme(scheme) {
  if (!(scheme instanceof Scheme)) {
    throw new Error('Scheme must be a Scheme.')
  }
}

function getSchemeName(value) {
  const name = typeof value === 'string' ? value.trim() : ''

  if (!name) {
    throw new Error('Scheme name is required.')
  }

  return name
}

function normalizeParameterIds(ids) {
  if (!Array.isArray(ids)) {
    throw new Error('Parameter ids must be an array.')
  }

  const normalizedIds = ids.map((value) => {
    const id = Number(value)

    if (!Number.isFinite(id) || id <= 0) {
      throw new Error('Invalid parameter id.')
    }

    return id
  })

  return [...new Set(normalizedIds)]
}

export default class SchemesManager {
  constructor(remoteAPI) {
    if (
      !remoteAPI ||
      typeof remoteAPI.find !== 'function' ||
      typeof remoteAPI.get !== 'function' ||
      typeof remoteAPI.create !== 'function' ||
      typeof remoteAPI.update !== 'function' ||
      typeof remoteAPI.remove !== 'function' ||
      typeof remoteAPI.getCurrentValues !== 'function' ||
      typeof remoteAPI.subscribeCurrentValues !== 'function' ||
      typeof remoteAPI.sendCommand !== 'function'
    ) {
      throw new Error('Invalid schemes remote API.')
    }

    this.remoteAPI = remoteAPI
  }

  async find(filter) {
    if (!(filter instanceof SchemesFilter)) {
      throw new Error('Filter must be a SchemesFilter.')
    }

    const request = SchemesFilterJSONEncoder.default(filter)
    const data = await this.remoteAPI.find(request)

    return toArray(data).map((item) => SchemeSummaryJSONDecoder.parse(item))
  }

  async get(id) {
    const schemeId = getSchemeId(id)

    const data = await this.remoteAPI.get(schemeId)
    const schemeData = Array.isArray(data) ? data[0] : data

    if (!schemeData) {
      throw new Error('Scheme not found.')
    }

    return SchemeJSONDecoder.parse(schemeData)
  }

  create(scheme) {
    validateScheme(scheme)

    const unit = Number(scheme.unit)
    const author = Number(scheme.author)

    if (!Number.isFinite(unit) || unit <= 0) {
      throw new Error('Scheme unit is required.')
    }

    if (!Number.isFinite(author) || author <= 0) {
      throw new Error('Scheme author is required.')
    }

    const attr = SchemeJSONEncoder.default(scheme)

    delete attr.id

    return this.remoteAPI.create({
      ...attr,
      unit,
      author,
      name: getSchemeName(scheme.name),
      description:
        typeof scheme.description === 'string' ? scheme.description.trim() : '',
    })
  }

  updateProfile(scheme) {
    validateScheme(scheme)

    const id = getSchemeId(scheme.id)

    return this.remoteAPI.update(id, {
      name: getSchemeName(scheme.name),
      description:
        typeof scheme.description === 'string' ? scheme.description.trim() : '',
    })
  }

  updateModel(scheme) {
    validateScheme(scheme)

    const id = getSchemeId(scheme.id)
    const encoded = SchemeJSONEncoder.default(scheme)

    return this.remoteAPI.update(id, {
      data: encoded.data,
      proxy: encoded.proxy,
    })
  }

  async getCurrentValues(ids) {
    const parameterIds = normalizeParameterIds(ids)

    if (!parameterIds.length) {
      return []
    }

    const data = await this.remoteAPI.getCurrentValues(parameterIds)

    return toArray(data)
  }

  subscribeCurrentValues(listener) {
    if (typeof listener !== 'function') {
      throw new Error('Current values listener must be a function.')
    }

    return this.remoteAPI.subscribeCurrentValues(listener)
  }

  sendCommand(command) {
    if (!command || typeof command !== 'object') {
      throw new Error('Invalid scheme command.')
    }

    const parameterId = Number(command.parameterId)

    if (!Number.isFinite(parameterId) || parameterId <= 0) {
      throw new Error('Scheme command parameter is required.')
    }

    if (!Object.hasOwn(command, 'value')) {
      throw new Error('Scheme command value is required.')
    }

    return this.remoteAPI.sendCommand({
      parameterId,
      value: command.value,
    })
  }

  remove(id) {
    return this.remoteAPI.remove(getSchemeId(id))
  }
}
