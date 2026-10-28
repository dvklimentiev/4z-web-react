import { useId } from 'react'
import { useTranslation } from '../../../shared/lib/localization'
import useRoleUsersViewModel from '../viewmodel/useRoleUsersViewModel'

export default function RoleUsersView(props) {
  const { t } = useTranslation()
  const headingId = useId()
  const vm = useRoleUsersViewModel(props)

  return (
    <section
      className="access-section access-role-users"
      aria-labelledby={headingId}
      aria-busy={vm.isLoading}
    >
      <header className="access-section__header">
        <h2 id={headingId} className="access-section__title">
          {t('accessRoleUsers.title')}
        </h2>

        <button
          type="button"
          className="access-button"
          disabled={vm.isLoading}
          onClick={vm.reload}
        >
          {t('accessRoleUsers.refresh')}
        </button>
      </header>

      <label className="access-field">
        <span>{t('accessRoleUsers.search')}</span>

        <input
          type="search"
          className="access-input"
          value={vm.search}
          onChange={(event) => vm.changeSearch(event.target.value)}
          placeholder={t('accessRoleUsers.searchPlaceholder')}
        />
      </label>

      {vm.isLoading ? (
        <p role="status" className="access-message">
          {t('common.status.loading')}
        </p>
      ) : vm.error ? (
        <p role="alert" className="access-message access-message--error">
          {t(
            vm.error.code === 1410
              ? 'accessRoleUsers.denied'
              : 'accessRoleUsers.loadError',
          )}
        </p>
      ) : (
        <>
          {vm.directoryError && (
            <p role="alert" className="access-message access-message--error">
              {t('accessRoleUsers.directoryError')}
            </p>
          )}

          <p role="status" className="access-message">
            {t('accessRoleUsers.count', {
              shown: vm.rows.length,
              total: vm.total,
            })}
          </p>

          {vm.rows.length === 0 ? (
            <p className="access-message">
              {t(
                vm.total ? 'accessRoleUsers.notFound' : 'accessRoleUsers.empty',
              )}
            </p>
          ) : (
            <div className="access-table-wrap">
              <table className="access-table">
                <caption className="access-role-rules__caption">
                  {t('accessRoleUsers.title')}
                </caption>

                <thead>
                  <tr>
                    <th scope="col">ID</th>
                    <th scope="col">{t('accessRoleUsers.name')}</th>
                    <th scope="col">{t('accessRoleUsers.email')}</th>
                  </tr>
                </thead>

                <tbody>
                  {vm.rows.map((user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>

                      <td>
                        <strong className="access-role-rules__name">
                          {user.name ||
                            t('accessRoleUsers.fallbackName', {
                              id: user.id,
                            })}
                        </strong>

                        {!user.hasDetails && (
                          <span className="access-role-users__missing">
                            {t('accessRoleUsers.detailsUnavailable')}
                          </span>
                        )}
                      </td>

                      <td>{user.email || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  )
}
