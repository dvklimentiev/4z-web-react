import UIWindowManager from 'UIKit/PopupWindow/UIWindowManager.js'
import UIParametersPicker from 'Modules/parametersPicker/view/UIParametersPicker.js'
import UIGChartDataProxyConfiguratorView from 'Modules/schemeProxy/view/UIGChartDataProxyConfiguratorView.js'
import SchemeDataSourceModel from '../model/SchemeDataSourceModel'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import EquipmentsManager from '../../../../equipments/model/manager'
import EquipmentsRemoteAPI from '../../../../equipments/model/remoteAPI'
import EquipmentsFilter from '../../../../equipments/model/filter/EquipmentsFilter'
import Preferences from 'Lib/preferences/index.js'
import { translate } from '../../../../../shared/lib/localization'

function t(key) {
  return translate(Preferences.G_LOC, key)
}

const equipmentsManager = new EquipmentsManager(new EquipmentsRemoteAPI(ajwsx))

function openParameterPicker(windowManager, target, unitId) {
  const pickerWindow = windowManager.build(
    t('schemes.editor.windows.parameterPicker'),
    '',
    {
      mode: 'FULL',
      width: '800px',
    },
  )
  pickerWindow.element.classList.add('scheme-parameter-picker-window')
  pickerWindow.element.style.zIndex = '120'

  const picker = new UIParametersPicker()

  picker.on('reload', async () => {
    picker.configDetail(null)

    try {
      picker.configSidebar(
        await equipmentsManager.find(
          new EquipmentsFilter({
            unit: Number(unitId),
            page: 0,
          }),
        ),
      )
    } catch (error) {
      console.error(error)
    }
  })

  picker.on('equipments.select', async (event) => {
    event.target.loader(true)

    try {
      picker.configDetail(
        await equipmentsManager.getEquipmentParameters(event.id),
      )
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
  document
    .querySelectorAll(
      '.scheme-data-source-window, .scheme-parameter-picker-window',
    )
    .forEach((element) => element.remove())

  const windowManager = new UIWindowManager(document.body)
  const dataSourceWindow = windowManager.build(
    t('schemes.editor.windows.dataSource'),
    '',
    {
      mode: 'FULL',
      width: '800px',
    },
  )
  dataSourceWindow.element.classList.add('scheme-data-source-window')
  dataSourceWindow.element.style.zIndex = '110'

  const form = new UIGChartDataProxyConfiguratorView()

  const model = new SchemeDataSourceModel({
    node,
    proxy,
  })

  const formData = model.getFormData()

  form.incoming = formData.incoming
  form.outgoing = formData.outgoing

  form.on('cell.pick', (event) => {
    openParameterPicker(windowManager, event.target, unitId)
  })

  form.on('save', (data) => {
    onSave?.(model.createProxy(data))
    dataSourceWindow.close()
  })

  dataSourceWindow.setContent(form.element)

  return dataSourceWindow
}
