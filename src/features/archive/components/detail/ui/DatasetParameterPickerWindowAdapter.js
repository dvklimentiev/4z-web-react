import { openDatasetParameterPicker } from './openDatasetParameterPicker'

export default class DatasetParameterPickerWindowAdapter {
  constructor({ openWindow = openDatasetParameterPicker } = {}) {
    if (typeof openWindow !== 'function') {
      throw new Error('Invalid dataset parameter picker.')
    }

    this.openWindow = openWindow
    this.pickerWindow = null
  }

  open(options) {
    this.close()

    this.pickerWindow = this.openWindow(options)

    return this.pickerWindow
  }

  close() {
    this.pickerWindow?.close?.()
    this.pickerWindow = null
  }

  destroy() {
    this.close()
  }
}
