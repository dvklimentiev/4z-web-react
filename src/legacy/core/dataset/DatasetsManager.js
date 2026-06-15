import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'
import DatasetFilter from './DatasetsFilter'

export default class DatasetsManager {
  constructor(ajwsx) {
    if (!(ajwsx instanceof AJWSQuery)) throw Error('Invalid parameter type')
    this.connector = ajwsx
  }
  async find(filter, callback) {
    if (!(filter instanceof DatasetFilter))
      throw new Error("Invalid parameter filter. Expected 'DatasetFilter'")

    return new Promise((resolve, reject) => {
      this.connector.query('datasets.find', filter, (result) => {
        if ((result?.error) ?? (!result)) reject(result?.error)
        else resolve(result.responseData)
      })
    })
  }
  async get(id) {
    if (typeof id != 'number')
      throw new Error("Invalid parameter 'id'. Expected 'Number'")

    let request = {
      id: parseInt(id),
    }

    return new Promise((resolve, reject) => {
      this.connector.query('datasets.get', request, (result) => {
        if ((result?.error) ?? (!result)) reject(result?.error)
        else resolve(result.responseData)
      })
    })
  }
  async update(id, attr) {
    if (typeof id != 'number')
      throw new Error("Invalid parameter 'id'. Expected 'Number'")
    if (!(attr instanceof Object))
      throw new Error("Invalid parameter 'attr'. Expected 'Object'")

    let request = {
      id: id,
      attr: attr,
    }

    return new Promise((resolve, reject) => {
      this.connector.query('datasets.update', request, (result) => {
        if ((result?.error) ?? (!result)) reject(result?.error)
        else resolve(result.responseData)
      })
    })
  }
  async create(attr) {
    if (!(attr instanceof Object))
      throw new Error("Invalid parameter 'attr'. Expected 'Object'")

    let request = {
      attr: attr,
    }

    return new Promise((resolve, reject) => {
      this.connector.query('datasets.create', request, (result) => {
        if (result.error) reject(result.error)
        else resolve(result.responseData)
      })
    })
  }
  async remove(id) {
    if (typeof id != 'number')
      throw new Error("Invalid parameter 'id'. Expected 'Number'")

    let request = {
      id: id,
    }

    return new Promise((resolve, reject) => {
      this.connector.query('datasets.remove', request, (result) => {
        if (result.error) reject(result.error)
        else resolve(result.responseData)
      })
    })
  }
}
