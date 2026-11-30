import MaintenanceStatus from '../data/MaintenanceStatus'

function fail(code) {
  return Object.assign(new Error(''), { code })
}

function id(value) {
  const number = Number(value)

  if (
    !['number', 'string'].includes(typeof value) ||
    !Number.isInteger(number) ||
    number <= 0
  ) {
    throw fail('invalidId')
  }

  return number
}

function readRows(value) {
  if (
    !Array.isArray(value) ||
    value.some(
      (row) =>
        !row ||
        typeof row !== 'object' ||
        !Number.isInteger(Number(row.id)) ||
        Number(row.id) <= 0,
    )
  ) {
    throw fail('invalidResponse')
  }

  return value
}

function isDeleted(row) {
  return [true, 1, '1'].includes(row.deleted)
}

export default class MaintenanceRemoteAPI {
  constructor(connector) {
    if (typeof connector?.query !== 'function') {
      throw new Error('Invalid maintenance connector.')
    }

    this.connector = connector
  }

  query(method, data, emptyAsArray = false) {
    return new Promise((resolve, reject) => {
      this.connector.query(method, data, (response) => {
        if (method === 'maintenance.find') {
          const result = response?.responseData ?? response

          console.log('[maintenance.find]', {
            filter: { ...data },
            error:
              response instanceof Error
                ? { code: response.code, message: response.message }
                : response?.error,
            rows: Array.isArray(result)
              ? result.map((item) => ({
                  id: item.id,
                  unit: item.unit,
                  equipment: item.equipment,
                  deleted: item.deleted,
                }))
              : null,
          })
        }

        const failure = response instanceof Error ? response : response?.error

        if (failure) {
          if (emptyAsArray && Number(failure.code) === 302) {
            resolve([])
          } else {
            reject(
              Object.assign(new Error(failure.message || ''), {
                code: failure.code,
              }),
            )
          }

          return
        }

        if (!response) {
          reject(fail('invalidResponse'))
          return
        }

        resolve(
          Object.prototype.hasOwnProperty.call(response, 'responseData')
            ? response.responseData
            : response,
        )
      })
    })
  }

  async find(filter) {
    const rows = await this.query('maintenance.find', filter, true)

    return readRows(rows).filter((row) => !isDeleted(row))
  }

  async findAll(filter, { isActive = () => true } = {}) {
    const collected = new Map()

    for (let page = 0; isActive(); page += 1) {
      const response = await this.query(
        'maintenance.find',
        { ...filter, page },
        true,
      )

      if (!isActive()) return []

      const rows = readRows(response)
      if (rows.length === 0) break

      const previousSize = collected.size

      for (const row of rows) {
        collected.set(Number(row.id), row)
      }

      // Если новых записей нет, показываем уже загруженные.
      if (collected.size === previousSize) {
        console.warn('[maintenance.findAll repeated page]', {
          page,
          ids: rows.map((row) => row.id),
          loaded: collected.size,
        })

        break
      }
    }

    return [...collected.values()].filter((row) => !isDeleted(row))
  }

  async get(workId) {
    const requestedId = id(workId)
    const response = await this.query('maintenance.get', {
      id: requestedId,
    })

    const [item] = readRows([response])

    if (Number(item.id) !== requestedId) {
      throw fail('invalidResponse')
    }

    if (isDeleted(item)) {
      throw fail('notFound')
    }

    return item
  }

  async getType(typeId) {
    const requestedId = id(typeId)
    const response = await this.query('catalog.maintenance.get', {
      id: requestedId,
    })

    const [item] = readRows([response])

    if (Number(item.id) !== requestedId) {
      throw fail('invalidResponse')
    }

    return item
  }

  async findTypes(filter) {
    const rows = await this.query('catalog.maintenance.find', filter, true)

    return readRows(rows)
  }

  async create(data) {
    const payload = {
      unit: id(data.unit),
      equipment: id(data.equipment),
      type: id(data.type),
      name: data.name.trim(),
      description: data.description.trim(),
      status: data.status ?? MaintenanceStatus.UPCOMING,
    }

    if (!payload.name) throw fail('nameRequired')

    if (!Object.values(MaintenanceStatus).includes(payload.status)) {
      throw fail('invalidStatus')
    }

    if (data.date) {
      const date = new Date(data.date)

      if (Number.isNaN(date.getTime())) throw fail('invalidDate')

      payload.date = date.toISOString()
    }

    console.log('[maintenance.create request]', { ...payload })

    const result = await this.query('maintenance.create', payload)
    const createdId = id(result?.id ?? result?.insertId ?? result)

    console.log('[maintenance.create result]', {
      createdId,
      response: result,
    })

    this.query('maintenance.get', { id: createdId })
      .then((item) => {
        console.log('[maintenance.get created]', item)
      })
      .catch((error) => {
        console.error('[maintenance.get created error]', {
          code: error.code,
          message: error.message,
        })
      })

    return createdId
  }

  async createType(data) {
    const payload = {
      unit: id(data.unit),
      name: data.name.trim(),
      description: data.description.trim(),
    }

    if (!payload.name) throw fail('nameRequired')

    const result = await this.query('catalog.maintenance.create', payload)

    return id(result?.id ?? result?.insertId ?? result)
  }

  async listTypes(unitId, { isActive = () => true } = {}) {
    const unit = id(unitId)

    const collect = async (scope) => {
      const found = new Map()

      for (let page = 0; isActive(); page += 1) {
        const rows = readRows(
          await this.query(
            'catalog.maintenance.find',
            { unit: scope, page },
            true,
          ),
        )

        if (!isActive()) return []
        if (!rows.length) break

        const previousSize = found.size

        for (const row of rows) {
          found.set(Number(row.id), row)
        }

        if (found.size === previousSize) break
      }

      return [...found.values()]
    }

    const groups = await Promise.all([collect(null), collect(unit)])

    return [
      ...new Map(groups.flat().map((row) => [Number(row.id), row])).values(),
    ].filter(
      (row) =>
        !isDeleted(row) && (row.unit == null || Number(row.unit) === unit),
    )
  }

  async update(workId, data) {
    const requestedId = id(workId)
    const attr = {}

    const has = (field) => Object.prototype.hasOwnProperty.call(data, field)

    if (has('name')) {
      attr.name = String(data.name ?? '').trim()

      if (!attr.name) throw fail('nameRequired')
    }

    if (has('description')) {
      attr.description = String(data.description ?? '').trim()
    }

    if (has('type')) {
      attr.type = id(data.type)
    }

    if (has('status')) {
      if (!Object.values(MaintenanceStatus).includes(data.status)) {
        throw fail('invalidStatus')
      }

      attr.status = data.status
    }

    if (has('date')) {
      if (data.date) {
        const date = new Date(data.date)

        if (Number.isNaN(date.getTime())) {
          throw fail('invalidDate')
        }

        attr.date = date.toISOString()
      } else {
        attr.date = null
      }
    }

    return this.query('maintenance.update', {
      id: requestedId,
      attr,
    })
  }

  async updateType(typeId, data) {
    const attr = {
      name: String(data.name ?? '').trim(),
      description: String(data.description ?? '').trim(),
    }

    if (!attr.name) throw fail('nameRequired')

    return this.query('catalog.maintenance.update', {
      id: id(typeId),
      attr,
    })
  }

  removeType(typeId) {
    return this.query('catalog.maintenance.remove', {
      id: id(typeId),
    })
  }

  async remove(workId) {
    const requestedId = id(workId)

    await this.query('maintenance.update', {
      id: requestedId,
      attr: { deleted: true },
    })

    let response

    try {
      response = await this.query('maintenance.get', {
        id: requestedId,
      })
    } catch (error) {
      if (Number(error.code) === 302) return
      throw error
    }

    const [item] = readRows([response])

    if (Number(item.id) !== requestedId || !isDeleted(item)) {
      throw fail('deleteNotConfirmed')
    }
  }
}
