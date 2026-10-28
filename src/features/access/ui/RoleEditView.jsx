import { useId } from 'react'
import Modal from '../../../shared/ui/modal/Modal'
import { useTranslation } from '../../../shared/lib/localization'
import useRoleEditViewModel from '../viewmodel/useRoleEditViewModel'

export default function RoleEditView(props) {
  const { t } = useTranslation()
  const nameErrorId = useId()
  const vm = useRoleEditViewModel(props)

  const errorText = vm.error
    ? vm.error.code === 1410
      ? t('accessRoleEdit.denied')
      : vm.error.code === 'ROLE_UPDATE_UNCONFIRMED'
        ? t('accessRoleEdit.unconfirmed')
        : vm.error.message || t('accessRoleEdit.failed')
    : ''

  function handleSubmit(event) {
    event.preventDefault()
    vm.submit()
  }

  return (
    <div className="access-role-edit">
      {vm.permissionError && (
        <p role="alert">{t('accessRoleEdit.permissionError')}</p>
      )}

      {vm.notice && (
        <p
          role={vm.notice.kind === 'error' ? 'alert' : 'status'}
          className={
            vm.notice.kind === 'error'
              ? 'access-message access-message--error'
              : 'access-message'
          }
        >
          {t(`accessRoleEdit.${vm.notice.key}`)}
        </p>
      )}

      {vm.canUpdate && (
        <div className="access-form-actions">
          <button
            type="button"
            className="access-button access-button--primary"
            disabled={vm.isSaving || vm.needsReload}
            onClick={vm.open}
          >
            {t('accessRoleEdit.edit')}
          </button>
        </div>
      )}

      {vm.isOpen && (
        <Modal
          isOpen
          title={t('accessRoleEdit.title')}
          size="md"
          overlayClassName="access-role-modal"
          showDefaultAction={false}
          onClose={vm.isSaving ? undefined : vm.close}
        >
          <form className="access-role-form" onSubmit={handleSubmit} noValidate>
            <fieldset
              className="access-role-edit__fields"
              disabled={vm.isSaving || vm.needsReload}
            >
              <label className="access-field">
                <span>{t('accessRoles.name')}</span>

                <input
                  className="access-input"
                  value={vm.values.name}
                  maxLength={255}
                  required
                  aria-invalid={Boolean(vm.validationErrors.name)}
                  aria-describedby={
                    vm.validationErrors.name ? nameErrorId : undefined
                  }
                  onChange={(event) => vm.change('name', event.target.value)}
                />
              </label>

              {vm.validationErrors.name && (
                <p
                  id={nameErrorId}
                  role="alert"
                  className="access-message access-message--error"
                >
                  {t(vm.validationErrors.name)}
                </p>
              )}

              <label className="access-field">
                <span>{t('accessRoles.description')}</span>

                <textarea
                  className="access-input"
                  rows={4}
                  value={vm.values.description}
                  onChange={(event) =>
                    vm.change('description', event.target.value)
                  }
                />
              </label>
            </fieldset>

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

              {vm.canUpdate && (
                <button
                  type="submit"
                  className="access-button access-button--primary"
                  disabled={!vm.canSave}
                >
                  {t(
                    vm.isSaving
                      ? 'common.status.saving'
                      : 'common.actions.save',
                  )}
                </button>
              )}
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
