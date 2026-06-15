import HistoryLevels from 'Core/ladger/HistoryLevels'
import DatasetProxy from './DatasetProxy'

export default class DatasetProxyJSONEncoder {
  static default(o) {
    if (!(o instanceof DatasetProxy))
      throw new Error("Invalid parameter 'o'. Expected 'DatasetProxy'")
      return { ...o }
  }  

  static stringify(object) {
    return JSON.stringify(this.default(object))
  }
}
