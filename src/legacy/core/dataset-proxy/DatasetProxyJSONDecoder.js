import HistoryLevels from 'Core/ladger/HistoryLevels'
import AggregateTypes from 'Core/ladger/AggregateTypes'
import DatasetProxy from './DatasetProxy'

export default class DatasetProxyJSONDecoder {
  static parse(o) {
    if (typeof o == "string") {
      try {
        o = JSON.parse(o)
      } catch (e) {
        throw new Error("Invalid parameter 'o'. Expected 'JSON String'")
      } 
    } else if (!(o instanceof Object)) throw new Error("Invalid parameter 'o'. Expected 'Object'|'JSON String'")

    let proxy = new DatasetProxy()
  
    if ('ids' in o && o.ids instanceof Array) proxy.ids = o.ids
    else proxy.ids = null

    if ('values' in o && o.values instanceof Array) proxy.values = o.values
    else proxy.values = null

    if ('names' in o && o.names instanceof Array) proxy.names = o.names
    else proxy.names = null

    if ('level' in o && typeof o.level == 'number')
      proxy.level = HistoryLevels.from(o.level)
    else proxy.level = HistoryLevels.MEDIUM

    if ('aggregate' in o && typeof o.aggregate == 'string')
      proxy.aggregate = AggregateTypes.from(o.aggregate)
    else this.aggregate = AggregateTypes.CURRENT

    if ('frequency' in o && typeof o.frequency == 'number')
      proxy.frequency = o.frequency
    else proxy.frequency = null

    if ('dateStart' in o) proxy.dateStart = o.dateStart
    else proxy.dateStart = null

    if ('dateFinish' in o) proxy.dateFinish = o.dateFinish
    else proxy.dateFinish = null

    if ('sort' in o && o.sort instanceof Array) proxy.sort = o.sort
    else proxy.sort = null

    if ('page' in o && typeof o.page == 'number') proxy.page = o.page
    else proxy.page = 0

    if ('offset' in o && typeof o.offset == 'number') proxy.offset = o.offset
    else proxy.offset = null

    if ('where' in o && typeof o.where == 'string') proxy.where = o.where
    else proxy.where = null
    return proxy
  }
}
