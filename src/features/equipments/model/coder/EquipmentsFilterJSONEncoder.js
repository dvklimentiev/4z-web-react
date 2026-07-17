import EquipmentsFilter from '../filter/EquipmentsFilter'

export default class EquipmentsFilterJSONEncoder {
  static default(filter) {
    if (!(filter instanceof EquipmentsFilter)) {
      throw new Error('Illegal argument type')
    }

    return {
      id: filter.id,
      dateStart: filter.dateStart,
      dateFinish: filter.dateFinish,
      unit: filter.unit,
      owned: filter.owned,
      search: filter.search,
      page: filter.page,
    }
  }
}
