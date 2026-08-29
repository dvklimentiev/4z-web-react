import UIWindowManager from 'UIKit/PopupWindow/UIWindowManager.js'
import UIChartModelExportView from 'Modules/jsonExport/view/UIChartModelExportView.js'
import Preferences from 'Lib/preferences/index.js'
import { translate } from '../../../../../shared/lib/localization'

function t(key) {
  return translate(Preferences.G_LOC, key)
}

function downloadJSON(data) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(data)], { type: 'text/plain' }),
  )

  const link = document.createElement('a')

  link.href = url
  link.download = 'model.json'
  link.click()

  URL.revokeObjectURL(url)
}

export function openSchemeExportWindow(data) {
  const windowManager = new UIWindowManager(document.body)
  const exportWindow = windowManager.build(
    t('schemes.editor.windows.exportModel'),
    '',
    {
      mode: 'FULL',
      width: '600px',
    },
  )
  exportWindow.element.classList.add('scheme-export-window')
  exportWindow.element.style.zIndex = '100'

  const form = new UIChartModelExportView()

  form.load(data)
  form.on('save', () => downloadJSON(data))

  exportWindow.setContent(form.element)
}
