export default class ReactRouterSchemeNavigator {
  constructor(navigate) {
    if (typeof navigate !== 'function') {
      throw new Error('Invalid navigate function.')
    }

    this.navigate = navigate
  }

  openScheme(id) {
    const schemeId = Number(id)

    if (!Number.isFinite(schemeId) || schemeId <= 0) {
      throw new Error('Invalid scheme id.')
    }

    this.navigate(`/schemes/${schemeId}`)
  }
}
