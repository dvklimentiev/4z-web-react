import { useId } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from '../../../shared/lib/localization'
import RolePermissionsPickerView from './RolePermissionsPickerView'

export default function RoleFormView({ viewModel: vm }) {
  const { t } = useTranslation()
  const nameErrorId = useId()

  const setupErrorKeys = {
    ROLE_NAME_AMBIGUOUS: 'ambiguous',
    ROLE_CREATE_UNCONFIRMED: 'unconfirmed',
    ROLE_RULES_UNAVAILABLE: 'unavailable',
  }

  const setupError = setupErrorKeys[vm.error?.code]

  const errorText = vm.error
    ? setupError
      ? t(`accessRoleSetup.${setupError}`)
      : vm.error.code === 1410
        ? t('accessRoles.form.errors.denied')
        : vm.error.message || t('accessRoles.form.errors.save')
    : ''

  function handleSubmit(event) {
    event.preventDefault()
    vm.submit()
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="access-role-form">
      <label className="access-field">
        <span>{t('accessRoles.name')}</span>

        <input
          value={vm.values.name}
          onChange={(event) => vm.changeName(event.target.value)}
          maxLength={255}
          required
          disabled={vm.locked}
          aria-invalid={Boolean(vm.validationErrors.name)}
          aria-describedby={vm.validationErrors.name ? nameErrorId : undefined}
          className="access-input"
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
          value={vm.values.description}
          onChange={(event) => vm.changeDescription(event.target.value)}
          rows={3}
          disabled={vm.locked}
          className="access-input"
        />
      </label>

      <RolePermissionsPickerView viewModel={vm} />

      {vm.error && (
        <p role="alert" className="access-message access-message--error">
          {errorText}
        </p>
      )}

      {vm.outcome && (
        <div role="status">
          <p>
            {vm.outcome.confirmed === null
              ? t('accessRoleSetup.unverified')
              : t('accessRoleSetup.partial', {
                  count: vm.outcome.confirmed,
                  total: vm.outcome.total,
                })}
          </p>

          <Link
            className="access-role-link"
            to={`/admin/roles/${vm.outcome.roleId}`}
            onClick={vm.cancel}
          >
            {t('accessRoleSetup.open')}
          </Link>
        </div>
      )}

      <div className="access-form-actions">
        <button
          type="button"
          onClick={vm.cancel}
          disabled={vm.isSaving}
          className="access-button"
        >
          {t(
            vm.outcome || vm.blocked
              ? 'common.actions.close'
              : 'common.actions.cancel',
          )}
        </button>

        {vm.canCreate && !vm.outcome && !vm.blocked && (
          <button
            type="submit"
            disabled={vm.isSaving || vm.optionsLoading}
            className="access-button access-button--primary"
          >
            {t(vm.isSaving ? 'common.status.saving' : 'common.actions.save')}
          </button>
        )}
      </div>
    </form>
  )
}
