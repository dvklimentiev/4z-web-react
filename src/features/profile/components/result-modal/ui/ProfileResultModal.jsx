import successIcon from '../../../../../assets/global/status-success.svg'
import errorIcon from '../../../../../assets/global/status-error.svg'
import Modal from '../../../../../shared/ui/modal/Modal'
import './profileResultModal.css'
import { useTranslation } from '../../../../../shared/lib/localization'

const RESULT_ERROR_KEYS = {
  userSave: 'profile.user.errors.save',
  avatar: 'profile.user.errors.avatar',
  avatarFileRequired: 'profile.user.errors.avatarFileRequired',
  avatarRead: 'profile.user.errors.avatarRead',
  avatarFormat: 'profile.user.errors.avatarFormat',
  avatarProcess: 'profile.user.errors.avatarProcess',
  avatarSize: 'profile.user.errors.avatarSize',
  avatarPrepare: 'profile.user.errors.avatarPrepare',

  companyNotFound: 'profile.company.errors.notFound',
  companyNameRequired: 'profile.company.errors.nameRequired',
  companySave: 'profile.company.errors.save',
  companyNotPersisted: 'profile.company.errors.notPersisted',

  passwordRequired: 'profile.password.errors.required',
  passwordMismatch: 'profile.password.errors.mismatch',
  passwordSave: 'profile.password.errors.save',

  adminUserNotFound: 'adminUsers.validation.userNotFound',
  adminUserNameRequired: 'adminUsers.validation.nameRequired',
  adminUserPhoneInvalid: 'adminUsers.validation.phoneInvalid',
  adminUserOrganizationRequired: 'adminUsers.validation.organizationRequired',
  adminUserEmailInvalid: 'adminUsers.validation.emailInvalid',
  adminUserNewPasswordRequired: 'adminUsers.validation.newPasswordRequired',
  adminUserPasswordRequired: 'adminUsers.validation.passwordRequired',
  adminUserPasswordMismatch: 'adminUsers.validation.passwordMismatch',

  adminUserAction: 'adminUsers.errors.action',
  adminUserSave: 'adminUsers.errors.save',
  adminUserSaveNotPersisted: 'adminUsers.errors.saveNotPersisted',
  adminUserPassword: 'adminUsers.errors.password',
  adminUserPasswordNotChanged: 'adminUsers.errors.passwordNotChanged',
  adminUserStatus: 'adminUsers.errors.status',
  adminUserStatusNotChanged: 'adminUsers.errors.statusNotChanged',
  adminUserCreate: 'adminUsers.errors.create',
  adminUserCreateNotPersisted: 'adminUsers.errors.createNotPersisted',
}

export default function ProfileResultModal({ result, onClose }) {
  const { t } = useTranslation()
  if (!result) {
    return null
  }

  const isSuccess = result.type === 'success'

  const errorMessage = isSuccess
    ? ''
    : result.message ||
      t(RESULT_ERROR_KEYS[result.code] || 'profile.result.unknown')

  return (
    <Modal isOpen size="sm" onClose={onClose}>
      <div
        className="profile-result-modal"
        role={isSuccess ? 'status' : 'alert'}
      >
        <img
          src={isSuccess ? successIcon : errorIcon}
          alt=""
          className="profile-result-modal__icon"
        />

        <h3 className="profile-result-modal__title">
          {isSuccess ? t('profile.result.success') : t('profile.result.error')}
        </h3>

        {errorMessage && (
          <p className="profile-result-modal__message">{errorMessage}</p>
        )}
      </div>
    </Modal>
  )
}
