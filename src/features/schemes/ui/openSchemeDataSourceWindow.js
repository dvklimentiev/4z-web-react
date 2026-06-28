import Preferences from 'Lib/preferences/index.js'
import UIWindowManager from 'UIKit/PopupWindow/UIWindowManager.js'
import UIParametersPicker from 'Modules/parametersPicker/view/UIParametersPicker.js'
import UIGChartDataProxyConfiguratorView from 'Modules/schemeProxy/view/UIGChartDataProxyConfiguratorView.js'
import SchemaProxy from 'Core/scheme-proxy/SchemaProxy.js'
import SchemaProxyIncomingItem from 'Core/scheme-proxy/SchemaProxyIncomingItem.js'
import SchemaProxyOutgoingItem from 'Core/scheme-proxy/SchemaProxyOutgoingItem.js'
import {
  fetchEquipmentParameters,
  fetchEquipments,
} from '../../equipments/api/equipmentsApi.js'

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

function hasParameterId(value) {
  return value !== null && value !== undefined && value !== ''
}

function openParameterPicker(windowManager, target, unitId) {
  const pickerWindow = windowManager.build('Выбор параметра', '', {
    mode: 'FULL',
    width: '800px',
  })
  pickerWindow.element.classList.add('scheme-parameter-picker-window')
  pickerWindow.element.style.zIndex = '120'

  const picker = new UIParametersPicker()

  picker.on('reload', async () => {
    picker.configDetail(null)

    try {
      picker.configSidebar(await fetchEquipments(unitId))
    } catch (error) {
      console.error(error)
    }
  })

  picker.on('equipments.select', async (event) => {
    event.target.loader(true)

    try {
      picker.configDetail(await fetchEquipmentParameters(event.id))
    } catch (error) {
      console.error(error)
      picker.configDetail(null)
    } finally {
      event.target.loader(false)
    }
  })

  picker.on('parameters.select', (parameter) => {
    target.value = parameter.parameterId
    pickerWindow.close()
  })

  pickerWindow.setContent(picker.element)
  picker.reload()
}

export function openSchemeDataSourceWindow({
  node,
  proxy,
  unitId = 1,
  onSave,
}) {
  Preferences.G_LOC = 'ru'

  document
    .querySelectorAll(
      '.scheme-data-source-window, .scheme-parameter-picker-window',
    )
    .forEach((element) => element.remove())

  const windowManager = new UIWindowManager(document.body)
  const dataSourceWindow = windowManager.build('Источник данных', '', {
    mode: 'FULL',
    width: '800px',
  })
  dataSourceWindow.element.classList.add('scheme-data-source-window')
  dataSourceWindow.element.style.zIndex = '110'

  const form = new UIGChartDataProxyConfiguratorView()
  const currentProxy = new SchemaProxy(parseProxy(proxy))
  const currentNodeProxy = node ? currentProxy.get(node.name) : null

  if (node) {
    form.incoming = Object.keys(node.exports || {}).map((key) => {
      const saved = currentNodeProxy?.incoming.find(
        (item) => item.parameter === key,
      )

      return {
        node: node.name,
        parameter: key,
        type: node.exports[key].type,
        parameterId: saved?.parameterId ?? null,
      }
    })

    form.outgoing = Object.keys(node.invocations || {}).map((key) => {
      const invocation = node.invocations[key]
      const saved = currentNodeProxy?.outgoing.find(
        (item) => item.type === invocation.type,
      )

      return {
        node: node.name,
        type: invocation.type,
        parameterId: saved?.parameterId ?? null,
        value: saved?.value ?? null,
      }
    })
  }

  form.on('cell.pick', (event) => {
    openParameterPicker(windowManager, event.target, unitId)
  })

  form.on('save', (data) => {
    const nextProxy = new SchemaProxy(parseProxy(proxy))
    const selectedNodeProxy = new SchemaProxy()

    data.incoming.forEach((item) => {
      if (hasParameterId(item.parameterId)) {
        selectedNodeProxy
          .getOrCreate(item.node)
          .push(new SchemaProxyIncomingItem(item))
      }
    })

    data.outgoing.forEach((item) => {
      if (hasParameterId(item.parameterId)) {
        selectedNodeProxy
          .getOrCreate(item.node)
          .push(new SchemaProxyOutgoingItem(item))
      }
    })

    if (node && selectedNodeProxy.isEmpty) {
      nextProxy.delete(node.name)
    } else {
      nextProxy.assign(selectedNodeProxy)
    }

    onSave?.(nextProxy.data)
    dataSourceWindow.close()
  })

  dataSourceWindow.setContent(form.element)

  return dataSourceWindow
}
