import LicensesFilter from '../filter/LicensesFilter'

export default class LicensesFilterJSONEncoder {
  static default(filter) {
    if (!(filter instanceof LicensesFilter)) {
      throw new Error('Filter must be a LicensesFilter.')
    }

    return {
      id: Number(filter.unitId),
    }
  }
}
