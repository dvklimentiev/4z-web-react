import Dataset from './Dataset'
import DatasetProxyJSONDecoder from '../dataset-proxy/DatasetProxyJSONDecoder'

export default class DatasetJSONDecoder {
  static parse(o) {
    let dataset = new Dataset()
    if (!(o instanceof Object))
      throw new Error("Invalid parameter 'o'. Expected 'Object'")
    if ('id' in o && !isNaN(parseInt(o.id))) dataset.id = parseInt(o.id)
    if ('parent' in o && !isNaN(parseInt(o.parent)))
      dataset.parent = parseInt(o.parent)
    if ('unit' in o && !isNaN(parseInt(o.unit))) dataset.unit = parseInt(o.unit)
    if ('name' in o && typeof o.name == 'string') dataset.name = o.name
    if ('description' in o && typeof o.description == 'string')
      dataset.description = o.description
    if ('create' in o && typeof o.create == 'string') dataset.create = o.create
    if ('update' in o && typeof o.update == 'string') dataset.update = o.update
    if ('author_id' in o && typeof o.author_id == 'number')
      dataset.author = o.author_id
    if ('author_name' in o && typeof o.author_name == 'string')
      dataset.author_name = o.author_name
    if ('author_email' in o && typeof o.author_email == 'string')
      dataset.author_email = o.author_email
    if ('author_job' in o && typeof o.author_job == 'string')
      dataset.author_job = o.author_job

    if ('proxy' in o) dataset.proxy = DatasetProxyJSONDecoder.parse(o.proxy)
    return dataset
  }
}
