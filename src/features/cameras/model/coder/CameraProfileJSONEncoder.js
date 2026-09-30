function validationError(code) {
  const error = new Error(code)
  error.code = code
  return error
}

export default class CameraProfileJSONEncoder {
  static encode(form) {
    const name = form.name.trim()
    const ip = form.ip.trim()
    const portText = String(form.port).trim()
    const port = Number(portText)
    const path = form.path.trim() || '/stream1'

    if (!name) {
      throw validationError('nameRequired')
    }

    const validIP =
      /^(\d{1,3}\.){3}\d{1,3}$/.test(ip) &&
      ip.split('.').every((part) => Number(part) <= 255)

    if (!validIP) {
      throw validationError('ipInvalid')
    }

    if (
      !/^\d+$/.test(portText) ||
      !Number.isInteger(port) ||
      port < 1 ||
      port > 65535
    ) {
      throw validationError('portInvalid')
    }

    if (typeof form.enabled !== 'boolean') {
      throw validationError('enabledRequired')
    }

    const attributes = {
      name,
      ip,
      port,
      path: path.startsWith('/') ? path : `/${path}`,
      login: form.login,
      description: form.description.trim(),
      enabled: form.enabled ? 1 : 0,
    }

    // Не обрезаем пробелы в пароле и не отправляем пустое поле.
    if (form.password !== '') {
      attributes.password = form.password
    }

    return attributes
  }
}
