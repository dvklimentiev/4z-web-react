import { useTranslation } from '../../../shared/lib/localization'
import RuleActionsView, { RuleActionsCell } from './RuleActionsView'
import RuleCreateView from './RuleCreateView'
import PermissionPlaygroundView from './PermissionPlaygroundView'

export default function RulesView({ viewModel: vm }) {
  const { t } = useTranslation()

  const filters = [
    {
      field: 'featureId',
      label: t('accessRules.feature'),
      options: vm.features.map((item) => ({
        value: item.id,
        label: item.fullName ? `${item.fullName} · ${item.name}` : item.name,
      })),
    },
    {
      field: 'roleId',
      label: t('accessRules.role'),
      options: vm.roles.map((item) => ({
        value: item.id,
        label: `${item.name} · ${
          item.unit === null
            ? t('accessRules.systemRole')
            : t('accessRules.unitValue', { id: item.unit })
        }`,
      })),
    },
    {
      field: 'userId',
      label: t('accessRules.user'),
      options: vm.users.map((item) => ({
        value: item.id,
        label: `${
          item.name ||
          item.email ||
          t('accessRules.entityFallback', { id: item.id })
        } · ID: ${item.id}`,
      })),
    },
    {
      field: 'level',
      label: t('accessRules.level'),
      options: ['allow', 'deny'].map((level) => ({
        value: level,
        label: t(`accessRules.${level}`),
      })),
    },
  ]

  return (
    <section className="access-section" aria-busy={vm.isLoading}>
      <RuleCreateView viewModel={vm.create} />

      <p className="access-message">{t('accessRules.hint')}</p>

      <RuleActionsView viewModel={vm.actions} />
      <PermissionPlaygroundView viewModel={vm.playground} />

      <form
        className="access-toolbar access-rules-toolbar"
        onSubmit={(event) => {
          event.preventDefault()
          vm.applyFilters()
        }}
      >
        {filters.map((filter) => (
          <RuleFilter
            key={filter.field}
            label={filter.label}
            options={filter.options}
            value={vm.draft[filter.field]}
            disabled={filter.field !== 'level' && vm.directoriesLoading}
            onChange={(value) => vm.changeFilter(filter.field, value)}
          />
        ))}

        <button
          type="submit"
          className="access-button access-button--primary"
          disabled={vm.isLoading}
        >
          {t('accessFeatures.find')}
        </button>

        <button
          type="button"
          className="access-button"
          onClick={vm.resetFilters}
        >
          {t('accessFeatures.reset')}
        </button>

        <button
          type="button"
          className="access-button"
          disabled={vm.isLoading || vm.directoriesLoading}
          onClick={vm.reload}
        >
          {t('accessFeatures.refresh')}
        </button>
      </form>

      {vm.isLoading && (
        <p role="status" className="access-message">
          {t('common.status.loading')}
        </p>
      )}

      {vm.error && (
        <p role="alert" className="access-message access-message--error">
          {t(
            vm.error.code === 1410
              ? 'accessRules.denied'
              : 'accessRules.loadError',
          )}
        </p>
      )}

      {!vm.error && vm.directoriesLoading && (
        <p role="status" className="access-message">
          {t('accessRules.directoriesLoading')}
        </p>
      )}

      {!vm.error && vm.directoryError && (
        <p role="alert" className="access-message access-message--error">
          {t('accessRules.directoryError')}
        </p>
      )}

      {!vm.isLoading && !vm.error && (
        <>
          <p className="access-count">
            {t('accessRules.count', { count: vm.rows.length })}
          </p>

          {vm.rows.length === 0 ? (
            <p className="access-empty">{t('accessRules.empty')}</p>
          ) : (
            <div className="access-table-wrap">
              <table
                className="access-table"
                aria-label={t('accessRules.title')}
              >
                <thead>
                  <tr>
                    <th scope="col">ID</th>
                    <th scope="col">{t('accessRules.target')}</th>
                    <th scope="col">{t('accessRules.subject')}</th>
                    <th scope="col">{t('accessRules.unit')}</th>
                    <th scope="col">{t('accessRules.level')}</th>
                    <th scope="col">{t('accessRules.priority')}</th>
                    {vm.actions.hasActions && (
                      <th scope="col">{t('accessRules.manage.actions')}</th>
                    )}
                  </tr>
                </thead>

                <tbody>
                  {vm.rows.map((rule) => {
                    const isGroup = rule.featureGroup !== null
                    const isUser = rule.user !== null

                    const target = isGroup ? rule.actionGroup : rule.action

                    const subject = isUser ? rule.userDetails : rule.roleDetails

                    return (
                      <tr key={rule.id}>
                        <td>{rule.id}</td>

                        <EntityCell
                          type={isGroup ? 'group' : 'feature'}
                          id={isGroup ? rule.featureGroup : rule.feature}
                          title={target?.fullName || target?.name}
                          detail={target?.name}
                        />

                        <EntityCell
                          type={isUser ? 'user' : 'role'}
                          id={isUser ? rule.user : rule.role}
                          title={
                            subject?.name || (isUser ? subject?.email : '')
                          }
                          detail={isUser && subject?.name ? subject.email : ''}
                        />

                        <td>
                          {t('accessRules.unitValue', {
                            id: rule.unit,
                          })}
                        </td>

                        <td>
                          <span
                            className={`access-badge access-rules__level--${rule.level}`}
                          >
                            {t(`accessRules.${rule.level}`)}
                          </span>
                        </td>

                        <td>{rule.priority}</td>
                        <RuleActionsCell viewModel={vm.actions} rule={rule} />
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  )
}

function RuleFilter({ label, options, value, disabled, onChange }) {
  const { t } = useTranslation()

  const missing =
    value !== null &&
    !options.some((option) => String(option.value) === String(value))

  return (
    <label className="access-field">
      <span>{label}</span>

      <select
        className="access-input"
        value={value ?? ''}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">{t('accessRules.all')}</option>

        {missing && (
          <option value={value} disabled>
            {t('accessRules.entityFallback', { id: value })}
          </option>
        )}

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

function EntityCell({ type, id, title, detail }) {
  const { t } = useTranslation()

  return (
    <td>
      <div className="access-rules__entity">
        <span className="access-rules__entity-kind">
          {t(`accessRules.types.${type}`)}
        </span>

        <strong>{title || t('accessRules.entityFallback', { id })}</strong>

        {detail && <code className="access-code">{detail}</code>}

        {title && <span className="access-rules__entity-kind">ID: {id}</span>}
      </div>
    </td>
  )
}
