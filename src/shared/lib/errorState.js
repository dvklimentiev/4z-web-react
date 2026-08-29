function normalizeString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

export function createErrorState(error, fallbackCode = 'unknown') {
  const errorObject = error && typeof error === 'object' ? error : null

  const message =
    error instanceof Error
      ? normalizeString(error.message)
      : typeof error === 'string'
        ? normalizeString(error)
        : normalizeString(errorObject?.message)

  const code =
    normalizeString(errorObject?.code) ||
    normalizeString(fallbackCode) ||
    'unknown'

  return Object.freeze({
    code,
    message,
  })
}
