import Preferences from 'Lib/preferences/index.js'
import UIWindowManager from 'UIKit/PopupWindow/UIWindowManager.js'
import UIChartModelExportView from 'Modules/jsonExport/view/UIChartModelExportView.js'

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
  Preferences.G_LOC = 'ru'

  const windowManager = new UIWindowManager(document.body)
  const exportWindow = windowManager.build('Export Data Model', '', {
    mode: 'FULL',
    width: '600px',
  })
  exportWindow.element.classList.add('scheme-export-window')
  exportWindow.element.style.zIndex = '100'

  const form = new UIChartModelExportView()

  form.load(data)
  form.on('save', () => downloadJSON(data))

  exportWindow.setContent(form.element)
}
