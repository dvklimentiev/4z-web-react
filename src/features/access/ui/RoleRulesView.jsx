import { useTranslation } from '../../../shared/lib/localization'
import useRoleRulesViewModel from '../viewmodel/useRoleRulesViewModel'
import RoleRuleCreateView from './RoleRuleCreateView'
import RoleRulesTableView from './RoleRulesTableView'

export default function RoleRulesView({
  role,
  rolesApi,
  rulesApi,
  featuresApi,
  permissionsApi,
}) {
  const { t } = useTranslation()

  const {
    rows,
    features,
    featuresReady,
    isLoading,
    error,
    directoriesLoading,
    directoryError,
    reload,
    reloadRules,
    acceptRules,
  } = useRoleRulesViewModel({
    rulesApi,
    roleId: role.id,
  })

  const errorText = error
    ? error.code === 1410
      ? t('accessRoleRules.denied')
      : error.message || t('accessRoleRules.loadError')
    : ''

  return (
    <section className="access-section">
      <header className="access-section__header">
        <h2 className="access-section__title">{t('accessRoleRules.title')}</h2>

        <button
          type="button"
          className="access-button"
          disabled={isLoading || directoriesLoading}
          onClick={reload}
        >
          {t('accessRoleRules.refresh')}
        </button>
      </header>

      <p className="access-role-rules__hint">{t('accessRoleRules.hint')}</p>
      {!isLoading && !error && featuresReady && (
        <RoleRuleCreateView
          key={role.id}
          role={role}
          rolesApi={rolesApi}
          rulesApi={rulesApi}
          permissionsApi={permissionsApi}
          features={features}
          featuresApi={featuresApi}
          onCreated={reloadRules}
        />
      )}
      {isLoading && (
        <p role="status" className="access-message">
          {t('common.status.loading')}
        </p>
      )}

      {error && (
        <p role="alert" className="access-message access-message--error">
          {errorText}
        </p>
      )}

      {!error && directoriesLoading && (
        <p role="status" className="access-message">
          {t('accessRules.directoriesLoading')}
        </p>
      )}

      {!error && directoryError && (
        <p role="alert" className="access-message access-message--error">
          {t('accessRules.directoryError')}
        </p>
      )}

      {!isLoading &&
        !error &&
        (rows.length === 0 ? (
          <p className="access-message">{t('accessRoleRules.empty')}</p>
        ) : (
          <RoleRulesTableView
            rows={rows}
            roleId={role.id}
            rulesApi={rulesApi}
            permissionsApi={permissionsApi}
            onRulesChanged={acceptRules}
          />
        ))}
    </section>
  )
}
