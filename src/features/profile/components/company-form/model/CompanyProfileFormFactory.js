import CompanyProfileJSONDecoder from '../../../model/coder/CompanyProfileJSONDecoder'
import ProfileManager from '../../../model/manager'
import ProfileRemoteAPI from '../../../model/remoteAPI'
import CompanyProfileFormPresenter from '../presenter/CompanyProfileFormPresenter'
import CompanyProfileFormManager from './CompanyProfileFormManager'

export default class CompanyProfileFormFactory {
  static create({ connector, unit, onUnitChange, onResult } = {}) {
    const profile = CompanyProfileJSONDecoder.parse(unit)

    const profileManager = new ProfileManager(new ProfileRemoteAPI(connector))

    const manager = new CompanyProfileFormManager(profile)

    const presenter = new CompanyProfileFormPresenter({
      manager,
      profileManager,
      companyId: profile.id,
      onUnitChange,
      onResult,
    })

    return {
      profile,
      manager,
      presenter,
      profileManager,
    }
  }
}
