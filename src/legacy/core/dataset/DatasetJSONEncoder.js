import HistoryLevels from 'Core/ladger/HistoryLevels'
import Dataset from './Dataset'
import DatasetProxyJSONEncoder from '../dataset-proxy/DatasetProxyJSONEncoder'

export default class DatasetJSONEncoder {
  static default(o) {
    if (!(o instanceof Dataset))
      throw new Error("Invalid parameter 'o'. Expected 'Dataset'")

    return {
      id: o.id,
      parent: o.parent,
      name: o.name,
      unit: o.unit,
      create: o.create,
      update: o.update,
      author: o.author,
      author_email: o.author_email,
      author_name: o.author_name,
      author_email: o.author_email,
      author_job: o.author_job,
      description: o.description,
      proxy: DatasetProxyJSONEncoder.stringify(o.proxy),
    }
  }
  static attributes(o) {
    if (!(o instanceof Dataset))
      throw new Error("Invalid parameter 'o'. Expected 'Dataset'")
    
    return {
      parent: o.parent,
      name: o.name,
      unit: o.unit,
      author: o.author,
      description: o.description,
      proxy: DatasetProxyJSONEncoder.stringify(o.proxy),
    }
  }

  static stringify(o) {
    return JSON.stringify(this.default(o))
  }
}
