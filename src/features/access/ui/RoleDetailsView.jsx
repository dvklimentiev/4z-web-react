import { useId } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from '../../../shared/lib/localization'
import './access.css'
import './roleDetails.css'
import RoleRulesView from './RoleRulesView'
import RoleEditView from './RoleEditView'
import RoleRemoveView from './RoleRemoveView'
import RoleUsersView from './RoleUsersView'

const tabs = [
  {
    id: 'information',
    labelKey: 'accessRoles.details.information',
  },
  {
    id: 'settings',
    labelKey: 'accessRoles.details.settings',
  },
]

export default function RoleDetailsView({
  viewModel,
  rolesApi,
  rulesApi,
  featuresApi,
  permissionsApi,
  usersDirectoryApi,
}) {
  const { t } = useTranslation()
  const idPrefix = useId()

  const {
    role,
    isLoading,
    error,
    isValidRoleId,
    activeTab,
    changeTab,
    reload,
    acceptRole,
  } = viewModel

  const errorKey =
    error?.code === 'INVALID_ROLE_ID'
      ? 'accessRoles.details.errors.invalidId'
      : error?.code === 1404
        ? 'accessRoles.details.errors.notFound'
        : error?.code === 1410
          ? 'accessRoles.errors.denied'
          : null

  const errorText = error
    ? errorKey
      ? t(errorKey)
      : error.message || t('accessRoles.details.errors.load')
    : ''

  function handleTabKeyDown(event, index) {
    let nextIndex

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (index + 1) % tabs.length
        break
      case 'ArrowLeft':
        nextIndex = (index + tabs.length - 1) % tabs.length
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = tabs.length - 1
        break
      default:
        return
    }

    event.preventDefault()
    changeTab(tabs[nextIndex].id)

    const buttons =
      event.currentTarget.parentElement.querySelectorAll('[role="tab"]')

    buttons[nextIndex]?.focus()
  }

  return (
    <section className="access-role-page">
      <nav
        className="access-role-page__breadcrumbs"
        aria-label={t('accessRoles.breadcrumbs')}
      >
        <ol>
          <li>
            <Link to="/admin/roles">{t('accessRoles.title')}</Link>
          </li>

          <li aria-hidden="true">/</li>

          <li aria-current="page">
            {role?.name || t('accessRoles.pageTitle')}
          </li>
        </ol>
      </nav>

      <header className="access-section__header">
        <h1 className="access-role-page__title">
          {role
            ? t('accessRoles.details.title', { name: role.name })
            : t('accessRoles.title')}
        </h1>

        {isValidRoleId && (
          <button
            type="button"
            onClick={reload}
            disabled={isLoading}
            className="access-button"
          >
            {t('accessRoles.details.refresh')}
          </button>
        )}
      </header>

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

      {!isLoading && !error && role && (
        <div className="access-role-page__card">
          <div
            role="tablist"
            aria-label={t('accessRoles.details.tabsLabel')}
            className="access-tabs access-role-page__tabs"
          >
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                id={`${idPrefix}-${tab.id}-tab`}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`${idPrefix}-${tab.id}-panel`}
                tabIndex={activeTab === tab.id ? 0 : -1}
                onClick={() => changeTab(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className="access-tab"
              >
                {t(tab.labelKey)}
              </button>
            ))}
          </div>

          <div
            id={`${idPrefix}-information-panel`}
            role="tabpanel"
            aria-labelledby={`${idPrefix}-information-tab`}
            hidden={activeTab !== 'information'}
            tabIndex={0}
          >
            <dl className="access-role-details__fields">
              <dt>ID</dt>
              <dd>{role.id}</dd>

              <dt>{t('accessRoles.name')}</dt>
              <dd>{role.name}</dd>

              <dt>{t('accessRoles.description')}</dt>
              <dd>{role.description || '—'}</dd>

              <dt>{t('accessRoles.scope')}</dt>
              <dd>
                <span
                  className={
                    role.unit === null
                      ? 'access-badge'
                      : 'access-badge access-badge--tenant'
                  }
                >
                  {role.unit === null
                    ? t('accessRoles.system')
                    : t('accessRoles.tenant', { unit: role.unit })}
                </span>
              </dd>
            </dl>
            <div className="access-role-information-actions">
              <RoleEditView
                role={role}
                rolesApi={rolesApi}
                permissionsApi={permissionsApi}
                onSaved={acceptRole}
              />

              <RoleRemoveView
                role={role}
                rolesApi={rolesApi}
                permissionsApi={permissionsApi}
                onChanged={acceptRole}
              />
            </div>

            <RoleUsersView
              key={role.id}
              roleId={role.id}
              rolesApi={rolesApi}
              usersDirectoryApi={usersDirectoryApi}
            />
          </div>

          <div
            id={`${idPrefix}-settings-panel`}
            role="tabpanel"
            aria-labelledby={`${idPrefix}-settings-tab`}
            hidden={activeTab !== 'settings'}
            tabIndex={0}
          >
            {activeTab === 'settings' && (
              <RoleRulesView
                role={role}
                rolesApi={rolesApi}
                rulesApi={rulesApi}
                featuresApi={featuresApi}
                permissionsApi={permissionsApi}
              />
            )}
          </div>
        </div>
      )}
    </section>
  )
}
