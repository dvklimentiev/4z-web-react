import Dataset from '../data/Dataset'
import DatasetProxyJSONEncoder from './DatasetProxyJSONEncoder'

export default class DatasetJSONEncoder {
  static default(dataset) {
    if (!(dataset instanceof Dataset)) {
      throw new Error('Dataset must be a Dataset.')
    }

    return {
      id: dataset.id,
      parent: dataset.parent,
      unit: dataset.unit,

      name: dataset.name,
      description: dataset.description,

      author: dataset.author,

      proxy: JSON.stringify(DatasetProxyJSONEncoder.default(dataset.proxy)),
    }
  }
}
