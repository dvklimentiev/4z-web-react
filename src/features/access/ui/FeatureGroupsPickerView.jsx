import { useTranslation } from '../../../shared/lib/localization'

export default function FeatureGroupsPickerView({ viewModel: vm }) {
  const { t } = useTranslation()

  if (vm.outcome) return null

  return (
    <fieldset className="access-feature-groups" disabled={vm.locked}>
      <legend>{t('accessFeatureForm.groups.title')}</legend>

      <p className="access-message">{t('accessFeatureForm.groups.hint')}</p>

      {vm.selectedGroupIds.length > 0 && (
        <button
          type="button"
          className="access-button"
          onClick={vm.clearGroups}
        >
          {t('accessFeatureForm.groups.clear')}
        </button>
      )}

      {vm.groupPermissionLoading || vm.groupsLoading ? (
        <p role="status">{t('common.status.loading')}</p>
      ) : vm.groupPermissionError ? (
        <p role="alert">{t('accessFeatureForm.groups.loadError')}</p>
      ) : !vm.canAssignGroups ? (
        <p>{t('accessFeatureForm.groups.denied')}</p>
      ) : vm.groupsError ? (
        <p role="alert">{t('accessFeatureForm.groups.loadError')}</p>
      ) : (
        <>
          <label className="access-field">
            <span>{t('accessFeatureForm.groups.search')}</span>

            <input
              type="search"
              className="access-input"
              value={vm.groupSearch}
              onChange={(event) => vm.changeGroupSearch(event.target.value)}
            />
          </label>

          <p>
            {t('accessFeatureForm.groups.selected', {
              count: vm.selectedGroupIds.length,
            })}
          </p>

          <div className="access-feature-groups__list">
            {vm.groups.length === 0 ? (
              <p className="access-message">
                {t('accessFeatureForm.groups.empty')}
              </p>
            ) : (
              vm.groups.map((group) => (
                <label key={group.id} className="access-feature-groups__item">
                  <input
                    type="checkbox"
                    checked={vm.selectedGroupIds.includes(group.id)}
                    onChange={() => vm.toggleGroup(group.id)}
                  />

                  <span>
                    <strong>{group.fullName || group.name}</strong>
                    <code className="access-code">{group.name}</code>
                  </span>
                </label>
              ))
            )}
          </div>
        </>
      )}
    </fieldset>
  )
}
