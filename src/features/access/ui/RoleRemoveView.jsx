import { useNavigate } from 'react-router-dom'
import Modal from '../../../shared/ui/modal/Modal'
import { useTranslation } from '../../../shared/lib/localization'
import useRoleRemoveViewModel from '../viewmodel/useRoleRemoveViewModel'

export default function RoleRemoveView(props) {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const vm = useRoleRemoveViewModel({
    ...props,
    onRemoved: () => navigate('/admin/roles', { replace: true }),
  })

  const errorText = vm.error
    ? vm.error.code === 1410
      ? t('accessRoleRemove.denied')
      : vm.error.code === 'ROLE_REMOVE_UNCONFIRMED'
        ? t('accessRoleRemove.unconfirmed')
        : vm.error.message || t('accessRoleRemove.failed')
    : ''

  return (
    <div className="access-role-remove">
      {vm.permissionError && (
        <p role="alert">{t('accessRoleRemove.permissionError')}</p>
      )}

      {vm.notice && (
        <p role="alert" className="access-message access-message--error">
          {t(`accessRoleRemove.${vm.notice}`)}
        </p>
      )}

      {vm.canRemove && (
        <button
          type="button"
          className="access-button access-role-remove__button"
          disabled={vm.isSaving || vm.needsReload}
          onClick={vm.open}
        >
          {t('accessRoleRemove.remove')}
        </button>
      )}

      {vm.isOpen && (
        <Modal
          isOpen
          title={t('accessRoleRemove.title')}
          size="md"
          overlayClassName="access-role-modal"
          showDefaultAction={false}
          onClose={vm.isSaving ? undefined : vm.close}
        >
          <div className="access-role-form">
            <p>
              {t('accessRoleRemove.confirm', {
                name: vm.target.name,
              })}
            </p>

            <p className="access-message">
              {t('accessRoleRemove.consequences')}
            </p>

            {vm.error && (
              <p role="alert" className="access-message access-message--error">
                {errorText}
              </p>
            )}

            <div className="access-form-actions">
              <button
                type="button"
                className="access-button"
                disabled={vm.isSaving}
                onClick={vm.close}
              >
                {t('common.actions.cancel')}
              </button>

              {vm.canRemove && (
                <button
                  type="button"
                  className="access-button access-role-remove__button"
                  disabled={vm.isSaving || vm.needsReload}
                  onClick={vm.submit}
                >
                  {t(
                    vm.isSaving
                      ? 'accessRoleRemove.removing'
                      : 'accessRoleRemove.remove',
                  )}
                </button>
              )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
