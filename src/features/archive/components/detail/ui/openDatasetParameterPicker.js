import Preferences from 'Lib/preferences/index.js'
import UIWindowManager from 'UIKit/PopupWindow/UIWindowManager.js'
import UIParametersPicker from 'Modules/parametersPicker/view/UIParametersPicker.js'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import EquipmentsManager from '../../../../equipments/model/manager'
import EquipmentsRemoteAPI from '../../../../equipments/model/remoteAPI'
import EquipmentsFilter from '../../../../equipments/model/filter/EquipmentsFilter'

const equipmentsManager = new EquipmentsManager(new EquipmentsRemoteAPI(ajwsx))

export function openDatasetParameterPicker({
  unitId = 1,
  excludedIds = [],
  onSelect,
}) {
  Preferences.G_LOC = 'ru'

  const windowManager = new UIWindowManager(document.body)
  const pickerWindow = windowManager.build('Выбор параметра', '', {
    mode: 'FULL',
    width: '800px',
  })
  pickerWindow.element.classList.add('dataset-parameter-window')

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
    if (excludedIds.includes(Number(parameter.parameterId))) {
      window.alert('Этот параметр уже добавлен')
      return
    }

    onSelect?.({
      id: Number(parameter.parameterId),
      name: parameter.parameter || `Параметр ${parameter.parameterId}`,
    })

    pickerWindow.close()
  })

  pickerWindow.setContent(picker.element)
  picker.reload()

  return pickerWindow
}
