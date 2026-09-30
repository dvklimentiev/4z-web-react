import SchemaProxy from 'Core/scheme-proxy/SchemaProxy.js'

const MIN_INFO_WIDTH = 260
const MAX_INFO_WIDTH = 600
const MAX_INFO_RATIO = 0.4

function parseProxy(value) {
  if (value && typeof value === 'object') {
    return value
  }

  try {
    return JSON.parse(value || '{}')
  } catch {
    return {}
  }
}

export default class SchemeDetailPresenter {
  constructor({ manager, schemesManager, storage = null }) {
    if (!manager || typeof manager.getState !== 'function') {
      throw new Error('Invalid scheme detail manager.')
    }

    if (
      !schemesManager ||
      typeof schemesManager.sendCommand !== 'function' ||
      typeof schemesManager.getCurrentValues !== 'function' ||
      typeof schemesManager.subscribeCurrentValues !== 'function'
    ) {
      throw new Error('Invalid schemes manager.')
    }

    this.manager = manager
    this.schemesManager = schemesManager
    this.storage = storage
  }

  setZoom(value) {
    const number = Number(value)

    if (!Number.isFinite(number)) {
      return
    }

    const zoom = Math.max(0.2, Math.min(2.2, Math.round(number * 100) / 100))

    this.manager.update({ zoom })

    try {
      this.storage?.updateSettings({ zoom })
    } catch {
      // Ошибка сохранения не должна мешать масштабированию.
    }
  }

  toggleInfo() {
    const isInfoOpen = this.manager.toggleInfo()

    try {
      this.storage?.saveInfoOpen(isInfoOpen)
    } catch {
      // Ошибка настроек не должна ломать Detail.
    }

    return isInfoOpen
  }

  startResizing() {
    this.manager.startResizing()
  }

  resizeInfo({ pointerX, detailRight, detailWidth }) {
    if (!this.manager.getState().isResizing) {
      return
    }

    const x = Number(pointerX)
    const right = Number(detailRight)
    const width = Number(detailWidth)

    if (
      !Number.isFinite(x) ||
      !Number.isFinite(right) ||
      !Number.isFinite(width)
    ) {
      return
    }

    const maxWidth = Math.min(MAX_INFO_WIDTH, width * MAX_INFO_RATIO)

    const requestedWidth = right - x

    const infoWidth = Math.max(
      MIN_INFO_WIDTH,
      Math.min(maxWidth, requestedWidth),
    )

    this.manager.setInfoWidth(infoWidth)
  }

  stopResizing() {
    this.manager.stopResizing()

    try {
      this.storage?.saveInfoWidth(this.manager.getState().infoWidth)
    } catch {
      // Ошибка настроек не должна ломать Detail.
    }
  }

  clearCommandError() {
    this.manager.clearCommandError()
  }

  getCurrentValues(ids) {
    return this.schemesManager.getCurrentValues(ids)
  }

  subscribeCurrentValues(listener) {
    return this.schemesManager.subscribeCurrentValues(listener)
  }

  async handleSchemeEvent(event, scheme) {
    const node = event?.target

    if (!node || !scheme) {
      return null
    }

    this.manager.clearCommandError()

    const proxy = new SchemaProxy(parseProxy(scheme.proxy))

    const nodeProxy = proxy.get(node.name)

    const command = nodeProxy?.outgoing.find((item) => item.type === event.type)

    if (!command) {
      this.manager.setCommandError(null, 'commandNotAssigned')

      return null
    }

    try {
      return await this.schemesManager.sendCommand({
        parameterId: command.parameterId,
        value: command.value,
      })
    } catch (error) {
      this.manager.setCommandError(error, 'commandSend')

      return null
    }
  }
}
