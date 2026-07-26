import DatasetsFilter from '../filter/DatasetsFilter'

export default class DatasetsFilterJSONEncoder {
  static default(filter) {
    if (!(filter instanceof DatasetsFilter)) {
      throw new Error('Filter must be a DatasetsFilter.')
    }

    return {
      id: filter.id,
      dateStart: filter.dateStart,
      dateFinish: filter.dateFinish,
      unit: filter.unit,
      search: filter.search,
      page: filter.page,
    }
  }
}
