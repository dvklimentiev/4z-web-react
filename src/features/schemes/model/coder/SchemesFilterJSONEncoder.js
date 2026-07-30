import SchemesFilter from '../filter/SchemesFilter'

export default class SchemesFilterJSONEncoder {
  static default(filter) {
    if (!(filter instanceof SchemesFilter)) {
      throw new Error('Filter must be a SchemesFilter.')
    }

    return {
      unit: filter.unit,
      dateStart: filter.dateStart,
      dateFinish: filter.dateFinish,
      search: filter.search,
      page: filter.page,
    }
  }
}
