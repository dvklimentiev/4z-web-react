import Modal from '../../../../../shared/ui/modal/Modal'
import CompanyProfileForm from '../../company-form/ui/CompanyProfileForm'
import ProfileResultModal from '../../result-modal/ui/ProfileResultModal'
import UserProfileForm from '../../user-form/ui/UserProfileForm'
import useProfileModal from './useProfileModal'
import './profileModal.css'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function ProfileModal({
  user,
  unit,
  onClose,
  onUserChange,
  onUnitChange,
}) {
  const { t } = useTranslation()
  const { state, presenter } = useProfileModal({
    user,
  })

  function handleResult(result) {
    presenter.showResult(result)
  }

  return (
    <>
      <Modal
        isOpen
        title={t('profile.title')}
        size="lg"
        onClose={onClose}
        showDefaultAction={false}
      >
        <div className="profile-modal-view">
          {state.isAdmin && (
            <div
              className="profile-modal-view__tabs"
              role="tablist"
              aria-label={t('profile.tabs.ariaLabel')}
            >
              <button
                type="button"
                role="tab"
                aria-selected={state.activeTab === 'user'}
                className={state.activeTab === 'user' ? 'is-active' : ''}
                onClick={() => presenter.selectUserTab()}
              >
                {t('profile.tabs.user')}
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={state.activeTab === 'company'}
                className={state.activeTab === 'company' ? 'is-active' : ''}
                onClick={() => presenter.selectCompanyTab()}
              >
                {t('profile.tabs.company')}
              </button>
            </div>
          )}

          {state.activeTab === 'user' && (
            <div role="tabpanel">
              <UserProfileForm
                user={user}
                onUserChange={onUserChange}
                onResult={handleResult}
                onClose={onClose}
              />
            </div>
          )}

          {state.isAdmin && state.activeTab === 'company' && (
            <div role="tabpanel">
              <CompanyProfileForm
                unit={unit}
                onUnitChange={onUnitChange}
                onResult={handleResult}
                onClose={onClose}
              />
            </div>
          )}
        </div>
      </Modal>

      <ProfileResultModal
        result={state.result}
        onClose={() => presenter.closeResult()}
      />
    </>
  )
}
