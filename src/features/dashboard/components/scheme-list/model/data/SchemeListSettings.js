function normalizeSchemeIds(values) {
  if (!Array.isArray(values)) {
    return []
  }

  return [
    ...new Set(
      values.map(Number).filter((id) => Number.isFinite(id) && id > 0),
    ),
  ]
}

export default class SchemeListSettings {
  constructor(data = {}) {
    this.schemeIds = normalizeSchemeIds(data.schemeIds)

    Object.seal(this)
  }

  hasScheme(id) {
    return this.schemeIds.includes(Number(id))
  }
}
