import { openSchemeDataSourceWindow } from './openSchemeDataSourceWindow'
import { openSchemeExportWindow } from './openSchemeExportWindow'

export default class SchemeEditorWindowAdapter {
  constructor({ unitId, onProxyChange = null }) {
    this.unitId = unitId
    this.onProxyChange = null
    this.dataSourceWindow = null

    this.setOnProxyChange(onProxyChange)
  }

  setOnProxyChange(listener) {
    this.onProxyChange = typeof listener === 'function' ? listener : null
  }

  openDataSource(node, scheme) {
    if (!scheme) {
      return null
    }

    this.closeDataSource()

    this.dataSourceWindow = openSchemeDataSourceWindow({
      node,
      proxy: scheme.proxy,
      unitId: this.unitId,
      onSave: (proxy) => {
        this.onProxyChange?.(proxy)
      },
    })

    return this.dataSourceWindow
  }

  openExport(model, scheme) {
    if (!scheme) {
      return
    }

    openSchemeExportWindow({
      ...scheme,
      data: model,
    })
  }

  closeDataSource() {
    this.dataSourceWindow?.close?.()
    this.dataSourceWindow = null

    document
      .querySelectorAll(
        '.scheme-data-source-window, .scheme-parameter-picker-window',
      )
      .forEach((element) => element.remove())
  }

  destroy() {
    this.closeDataSource()
  }
}
