import { useTranslation } from '../../../shared/lib/localization'
import { Link, useNavigate } from 'react-router-dom'

export default function RolesView({ viewModel }) {
  const { t } = useTranslation()

  const navigate = useNavigate()

  const {
    roles,
    roleGroups,
    searchInput,
    isLoading,
    error,
    changeSearch,
    applySearch,
    reload,
    createPermission,
    openCreateForm,
  } = viewModel

  function handleRoleRowClick(event, roleId) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    if (
      event.target.closest(
        'a, button, input, select, textarea, [role="button"], [contenteditable="true"]',
      )
    ) {
      return
    }

    if (window.getSelection()?.toString()) return

    navigate(`/admin/roles/${roleId}`)
  }

  function handleSearch(event) {
    event.preventDefault()
    applySearch()
  }

  const errorText = error
    ? error.code === 1410
      ? t('accessRoles.errors.denied')
      : error.message || t('accessRoles.errors.load')
    : ''

  return (
    <section className="access-section access-roles">
      <div className="access-section__header">
        <h2 className="access-section__title">{t('accessRoles.tabs.roles')}</h2>

        {createPermission.isAllowed && (
          <button
            type="button"
            onClick={openCreateForm}
            className="access-button access-roles__create"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>

            {t('accessRoles.create')}
          </button>
        )}
      </div>

      <form
        onSubmit={handleSearch}
        className="access-toolbar access-roles__filters"
      >
        <label className="access-field access-roles__search">
          <span>{t('accessRoles.search')}</span>

          <input
            type="search"
            value={searchInput}
            onChange={(event) => changeSearch(event.target.value)}
            placeholder={t('accessRoles.search')}
            className="access-input"
          />
        </label>

        <div className="access-roles__filter-actions">
          <button
            type="submit"
            disabled={isLoading}
            className="access-button access-button--primary"
          >
            {t('accessRoles.find')}
          </button>

          <button
            type="button"
            onClick={reload}
            disabled={isLoading}
            className="access-button"
          >
            {t('accessRoles.refresh')}
          </button>
        </div>
      </form>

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

      {!isLoading &&
        !error &&
        (roles.length === 0 ? (
          <p className="access-empty">{t('accessRoles.empty')}</p>
        ) : (
          <div className="access-table-wrap">
            <table className="access-table">
              <thead>
                <tr>
                  <th scope="col">ID</th>
                  <th scope="col">{t('accessRoles.name')}</th>
                  <th scope="col">{t('accessRoles.description')}</th>
                  <th scope="col">{t('accessRoles.scope')}</th>
                </tr>
              </thead>

              {roleGroups.map((group) => (
                <tbody key={group.id}>
                  <tr>
                    <th
                      scope="rowgroup"
                      colSpan={4}
                      className="access-roles__group-title"
                    >
                      <span className="access-roles__group-heading">
                        <span>
                          {group.unit === null
                            ? t('accessRoles.grouping.system')
                            : t('accessRoles.tenant', {
                                unit: group.unit,
                              })}
                        </span>

                        <span className="access-roles__group-count">
                          {t('accessRoles.grouping.count', {
                            count: group.roles.length,
                          })}
                        </span>
                      </span>
                    </th>
                  </tr>

                  {group.roles.map((role) => (
                    <tr
                      key={role.id}
                      className="access-role-row"
                      onClick={(event) => handleRoleRowClick(event, role.id)}
                    >
                      <td>{role.id}</td>

                      <td>
                        <Link
                          to={`/admin/roles/${role.id}`}
                          aria-label={t('accessRoles.details.open', {
                            name: role.name,
                          })}
                          className="access-role-link"
                        >
                          {role.name}
                        </Link>
                      </td>

                      <td>{role.description || '—'}</td>

                      <td>
                        <span
                          className={
                            role.unit === null
                              ? 'access-badge'
                              : 'access-badge access-badge--tenant'
                          }
                        >
                          {role.unit === null
                            ? t('accessRoles.system')
                            : t('accessRoles.tenant', {
                                unit: role.unit,
                              })}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        ))}
    </section>
  )
}
