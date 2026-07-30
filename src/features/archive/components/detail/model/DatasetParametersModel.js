import DatasetProxy from '../../../model/data/DatasetProxy'

function validateProxy(proxy) {
  if (!(proxy instanceof DatasetProxy)) {
    throw new Error('Dataset parameters require a DatasetProxy.')
  }
}

function getParameterId(parameter) {
  const id = Number(parameter?.id)

  if (!Number.isFinite(id) || id <= 0) {
    throw new Error('Выбран некорректный параметр.')
  }

  return id
}

function getParameterName(parameter, id) {
  const name = typeof parameter?.name === 'string' ? parameter.name.trim() : ''

  return name || `Параметр ${id}`
}

function hasParameter(ids, parameterId, ignoredIndex = -1) {
  return ids.some(
    (id, index) => index !== ignoredIndex && Number(id) === parameterId,
  )
}

function copyParameters(proxy) {
  return {
    ids: Array.isArray(proxy.ids) ? [...proxy.ids] : [],

    names: Array.isArray(proxy.names) ? [...proxy.names] : [],
  }
}

export default class DatasetParametersModel {
  getExcludedIds(proxy, ignoredIndex = -1) {
    validateProxy(proxy)

    const excludedIds = new Set()

    proxy.ids.forEach((value, index) => {
      if (index === ignoredIndex) {
        return
      }

      const id = Number(value)

      if (Number.isFinite(id) && id > 0) {
        excludedIds.add(id)
      }
    })

    return [...excludedIds]
  }

  insert(proxy, index, parameter) {
    validateProxy(proxy)

    const id = getParameterId(parameter)

    if (hasParameter(proxy.ids, id)) {
      throw new Error('Этот параметр уже добавлен.')
    }

    const { ids, names } = copyParameters(proxy)

    const position = Math.max(
      0,
      Math.min(ids.length, Math.trunc(Number(index) || 0)),
    )

    ids.splice(position, 0, id)

    names.splice(position, 0, getParameterName(parameter, id))

    return {
      ids,
      names,
    }
  }

  replace(proxy, index, parameter) {
    validateProxy(proxy)

    const position = Math.trunc(Number(index))

    if (
      !Number.isInteger(position) ||
      position < 0 ||
      position >= proxy.ids.length
    ) {
      throw new Error('Не удалось заменить параметр.')
    }

    const id = getParameterId(parameter)

    if (hasParameter(proxy.ids, id, position)) {
      throw new Error('Этот параметр уже добавлен.')
    }

    const { ids, names } = copyParameters(proxy)

    ids[position] = id

    names[position] = getParameterName(parameter, id)

    return {
      ids,
      names,
    }
  }

  remove(proxy, index) {
    validateProxy(proxy)

    const position = Math.trunc(Number(index))

    if (
      !Number.isInteger(position) ||
      position < 0 ||
      position >= proxy.ids.length
    ) {
      throw new Error('Не удалось удалить параметр.')
    }

    const { ids, names } = copyParameters(proxy)

    ids.splice(position, 1)
    names.splice(position, 1)

    return {
      ids,
      names,
    }
  }
}
