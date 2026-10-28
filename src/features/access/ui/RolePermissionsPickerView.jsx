import { useTranslation } from '../../../shared/lib/localization'

export default function RolePermissionsPickerView({ viewModel: vm }) {
  const { t } = useTranslation()

  return (
    <fieldset className="access-role-permissions" disabled={vm.locked}>
      <legend>{t('accessRoleSetup.title')}</legend>

      <p className="access-role-rules__hint">{t('accessRoleSetup.hint')}</p>

      {vm.selectedCount > 0 && (
        <button type="button" className="access-button" onClick={vm.clearRules}>
          {t('accessRoleSetup.clear')}
        </button>
      )}

      {vm.optionsLoading ? (
        <p role="status">{t('common.status.loading')}</p>
      ) : vm.optionsError ? (
        <div>
          <p role="alert">{t('accessRoleSetup.loadError')}</p>
          <button
            type="button"
            className="access-button"
            onClick={vm.reloadOptions}
          >
            {t('accessRoleSetup.reload')}
          </button>
        </div>
      ) : !vm.canCreateRules ? (
        <p>{t('accessRoleSetup.denied')}</p>
      ) : (
        <>
          <label className="access-field">
            <span>{t('accessRoleSetup.search')}</span>

            <input
              type="search"
              className="access-input"
              value={vm.search}
              onChange={(event) => vm.changeSearch(event.target.value)}
            />
          </label>

          <p>
            {t('accessRoleSetup.selected', {
              count: vm.selectedCount,
            })}
          </p>

          <div className="access-role-permissions__list">
            {vm.permissionRows.length === 0 && (
              <p>{t('accessRoleSetup.empty')}</p>
            )}

            {vm.permissionRows.map((feature) => (
              <label key={feature.id} className="access-role-permissions__row">
                <span>
                  <strong>{feature.fullName || feature.name}</strong>
                  <code className="access-code">{feature.name}</code>
                </span>

                <select
                  className="access-input"
                  value={feature.level}
                  onChange={(event) =>
                    vm.changeRule(feature, event.target.value)
                  }
                >
                  <option value="none">{t('accessRoleSetup.none')}</option>
                  <option value="allow">{t('accessRoleRules.allow')}</option>
                  <option value="deny">{t('accessRoleRules.deny')}</option>
                </select>
              </label>
            ))}
          </div>
        </>
      )}
    </fieldset>
  )
}
