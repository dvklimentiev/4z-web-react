import DatasetProxy from '../data/DatasetProxy'

export default class DatasetProxyJSONEncoder {
  static default(proxy) {
    if (!(proxy instanceof DatasetProxy)) {
      throw new Error('Proxy must be a DatasetProxy.')
    }

    return {
      ids: [...proxy.ids],
      names: [...proxy.names],
      values: proxy.values,

      level: proxy.level,
      aggregate: proxy.aggregate,
      frequency: proxy.frequency,

      dateStart: proxy.dateStart,
      dateFinish: proxy.dateFinish,

      sort: proxy.sort,
      page: proxy.page,
      offset: proxy.offset,
      where: proxy.where,
    }
  }
}
