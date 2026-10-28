import { useTranslation } from '../../../shared/lib/localization'

export default function FeatureGroupOutcomeView({ viewModel: vm }) {
  const { t } = useTranslation()
  const result = vm.outcome

  if (!result) return null

  return (
    <div className="access-feature-group-outcome">
      <p
        role={result.complete || vm.isSaving ? 'status' : 'alert'}
        className="access-message"
      >
        {t('accessFeatureForm.groups.result', {
          id: result.featureId,
          confirmed: result.confirmedGroupIds.length,
          total: result.groupIds.length,
        })}
      </p>

      {result.remainingGroupIds.length > 0 &&
        (vm.isSaving ? (
          <p role="status">{t('accessFeatureForm.groups.assigning')}</p>
        ) : (
          <>
            <p className="access-message access-message--error">
              {t('accessFeatureForm.groups.partial')}
            </p>

            <ul>
              {result.groups
                .filter((group) => result.remainingGroupIds.includes(group.id))
                .map((group) => (
                  <li key={group.id}>{group.name}</li>
                ))}
            </ul>

            {vm.isOpen ? (
              vm.canAssignGroups && (
                <button
                  type="button"
                  className="access-button"
                  disabled={!vm.canRetry}
                  onClick={vm.retryGroups}
                >
                  {t('accessFeatureForm.groups.retry')}
                </button>
              )
            ) : (
              <button
                type="button"
                className="access-button"
                disabled={vm.isSaving}
                onClick={vm.resume}
              >
                {t('accessFeatureForm.groups.resume')}
              </button>
            )}
          </>
        ))}
    </div>
  )
}
