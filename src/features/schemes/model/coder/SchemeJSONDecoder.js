import Scheme from '../data/Scheme'

function numberOrNull(value) {
  if (value === null || value === undefined || value === '') {
    return null
  }

  const number = Number(value)

  return Number.isFinite(number) ? number : null
}

function objectOrFallback(value, fallback) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value
  }

  if (typeof value !== 'string' || !value.trim()) {
    return fallback
  }

  try {
    const parsed = JSON.parse(value)

    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed
      : fallback
  } catch {
    return fallback
  }
}

export default class SchemeJSONDecoder {
  static parse(data) {
    const scheme = new Scheme()

    scheme.id = numberOrNull(data?.id)
    scheme.parent = numberOrNull(data?.parent)
    scheme.unit = numberOrNull(data?.unit)

    scheme.name = data?.name ?? ''
    scheme.description = data?.description ?? ''

    scheme.author = numberOrNull(data?.author_id ?? data?.author)
    scheme.authorName = data?.author_name ?? ''
    scheme.authorEmail = data?.author_email ?? ''
    scheme.authorJob = data?.author_job ?? ''

    scheme.createdAt = data?.create ?? data?.createdAt ?? null
    scheme.updatedAt = data?.update ?? data?.updatedAt ?? null

    scheme.data = objectOrFallback(data?.data, { nodes: [] })
    scheme.proxy = objectOrFallback(data?.proxy, {})

    scheme.netstate = data?.netstate ?? null
    scheme.tabs = data?.tabs ?? null
    scheme.href = data?.href ?? ''
    scheme.title = data?.title ?? ''

    return scheme
  }
}
