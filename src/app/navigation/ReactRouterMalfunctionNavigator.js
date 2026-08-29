export default class ReactRouterMalfunctionNavigator {
  constructor(navigate) {
    if (typeof navigate !== 'function') {
      throw new Error('Invalid navigate function.')
    }

    this.navigate = navigate
  }

  openMalfunction({ partId, malfunctionId }) {
    const part = Number(partId)
    const malfunction = Number(malfunctionId)

    if (!Number.isInteger(part) || part <= 0) {
      throw new Error('Invalid malfunction part id.')
    }

    if (!Number.isInteger(malfunction) || malfunction <= 0) {
      throw new Error('Invalid malfunction id.')
    }

    const search = new URLSearchParams({
      part: String(part),
      malfunction: String(malfunction),
    })

    this.navigate(`/equipments?${search.toString()}`)
  }
}
