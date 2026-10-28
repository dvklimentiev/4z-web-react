import { describe, expect, test, vi } from 'vitest'
import CompanyProfileJSONDecoder from './model/coder/CompanyProfileJSONDecoder'
import ProfileManager from './model/manager'
import CompanyProfileFormManager from './components/company-form/model/CompanyProfileFormManager'
import CompanyProfileFormPresenter from './components/company-form/presenter/CompanyProfileFormPresenter'

function createForm(unit) {
  const remoteAPI = {
    getCompany: vi.fn(async (id) => ({ id, name: 'Example organization' })),
    updateCompany: vi.fn(),
    updateUser: vi.fn(),
    changePassword: vi.fn(),
  }
  const profile = CompanyProfileJSONDecoder.parse(unit)
  const manager = new CompanyProfileFormManager(profile)
  const presenter = new CompanyProfileFormPresenter({
    manager,
    profileManager: new ProfileManager(remoteAPI),
    companyId: profile.id,
  })

  return { remoteAPI, manager, presenter }
}

describe('Company profile loading', () => {
  test.each([42, '42', { id: 42 }, { wuid: '42' }])(
    'loads the organization from session unit %j',
    async (unit) => {
      const { remoteAPI, manager, presenter } = createForm(unit)

      await presenter.initialize()

      expect(remoteAPI.getCompany).toHaveBeenCalledExactlyOnceWith(42)
      expect(manager.getState()).toMatchObject({
        isLoading: false,
        error: null,
        profile: { id: 42, name: 'Example organization' },
      })
    },
  )

  test.each([null, undefined, '', 'invalid', 0, -1, {}, true])(
    'does not request an organization for invalid unit %j',
    async (unit) => {
      const { remoteAPI, manager, presenter } = createForm(unit)

      await presenter.initialize()

      expect(remoteAPI.getCompany).not.toHaveBeenCalled()
      expect(manager.getState().isLoading).toBe(false)
      expect(manager.getState().error).not.toBeNull()
    },
  )
})
