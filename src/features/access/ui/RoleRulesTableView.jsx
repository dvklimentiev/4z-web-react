import Modal from '../../../shared/ui/modal/Modal'
import { useTranslation } from '../../../shared/lib/localization'
import useRoleRuleActionsViewModel from '../viewmodel/useRoleRuleActionsViewModel'

export default function RoleRulesTableView({
  rows,
  roleId,
  rulesApi,
  permissionsApi,
  onRulesChanged,
}) {
  const { t } = useTranslation()

  const vm = useRoleRuleActionsViewModel({
    roleId,
    rulesApi,
    permissionsApi,
    onRulesChanged,
  })

  const hasActions = vm.canUpdate || vm.canRemove

  function label(rule) {
    return rule.featureGroup !== null
      ? rule.actionGroup?.fullName ||
          rule.actionGroup?.name ||
          t('accessRoleRules.group', { id: rule.featureGroup })
      : rule.action?.fullName ||
          rule.action?.name ||
          t('accessRoleRules.unknownAction', { id: rule.feature })
  }

  const errorText = vm.error
    ? vm.error.code === 1410
      ? t('accessRoleRules.manage.denied')
      : vm.error.code === 'RULE_MUTATION_UNCONFIRMED'
        ? t('accessRoleRules.manage.unconfirmed')
        : vm.error.message || t('accessRoleRules.manage.failed')
    : ''

  function handleSubmit(event) {
    event.preventDefault()
    vm.submit()
  }

  return (
    <>
      {vm.permissionError && (
        <p role="alert">{t('accessRoleRules.manage.permissionError')}</p>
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
          {t(`accessRoleRules.manage.${vm.notice.key}`)}
        </p>
      )}

      <div className="access-table-wrap">
        <table className="access-table">
          <caption className="access-role-rules__caption">
            {t('accessRoleRules.title')}
          </caption>

          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">{t('accessRoleRules.action')}</th>
              <th scope="col">{t('accessRoleRules.level')}</th>
              <th scope="col">{t('accessRoleRules.priority')}</th>

              {hasActions && (
                <th scope="col">{t('accessRoleRules.manage.actions')}</th>
              )}
            </tr>
          </thead>

          <tbody>
            {rows.map((rule) => (
              <tr key={rule.id}>
                <td>{rule.id}</td>

                <td>
                  <strong className="access-role-rules__name">
                    {label(rule)}
                  </strong>

                  {(rule.actionGroup?.name || rule.action?.name) && (
                    <code className="access-code">
                      {rule.actionGroup?.name || rule.action?.name}
                    </code>
                  )}
                </td>

                <td>
                  <span
                    className={`access-badge access-role-rules__level--${rule.level}`}
                  >
                    {t(`accessRoleRules.${rule.level}`)}
                  </span>
                </td>

                <td>{rule.priority}</td>

                {hasActions && (
                  <td>
                    <div className="access-rule-actions">
                      {vm.canUpdate && (
                        <button
                          type="button"
                          className="access-button"
                          disabled={vm.isSaving || vm.needsReload}
                          onClick={() => vm.open('edit', rule)}
                        >
                          {t('accessRoleRules.manage.edit')}
                        </button>
                      )}

                      {vm.canRemove && (
                        <button
                          type="button"
                          className="access-button access-rule-actions__remove"
                          disabled={vm.isSaving || vm.needsReload}
                          onClick={() => vm.open('remove', rule)}
                        >
                          {t('accessRoleRules.manage.remove')}
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {vm.selection && (
        <Modal
          isOpen
          size="md"
          title={t(
            vm.selection.mode === 'edit'
              ? 'accessRoleRules.manage.edit'
              : 'accessRoleRules.manage.remove',
          )}
          showDefaultAction={false}
          onClose={vm.isSaving ? undefined : vm.close}
          overlayClassName="access-role-modal"
        >
          <form className="access-role-form" onSubmit={handleSubmit}>
            <p className="access-role-rules__hint">
              {label(vm.selection.rule)}
            </p>

            {vm.selection.mode === 'edit' ? (
              <fieldset
                className="access-rule-create__fields"
                disabled={vm.isSaving || vm.needsReload}
              >
                <label className="access-field">
                  <span>{t('accessRoleRules.level')}</span>

                  <select
                    className="access-input"
                    value={vm.values.level}
                    onChange={(event) => vm.change('level', event.target.value)}
                  >
                    <option value="allow">{t('accessRoleRules.allow')}</option>
                    <option value="deny">{t('accessRoleRules.deny')}</option>
                  </select>
                </label>

                <label className="access-field">
                  <span>{t('accessRoleRules.priority')}</span>

                  <input
                    type="number"
                    className="access-input"
                    min="0"
                    max="255"
                    step="1"
                    required
                    value={vm.values.priority}
                    onChange={(event) =>
                      vm.change('priority', event.target.value)
                    }
                  />
                </label>
              </fieldset>
            ) : (
              <p>
                {t('accessRoleRules.manage.confirmRemove', {
                  id: vm.selection.rule.id,
                })}
              </p>
            )}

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

              {(vm.selection.mode === 'edit' ? vm.canUpdate : vm.canRemove) && (
                <button
                  type="submit"
                  className={
                    vm.selection.mode === 'edit'
                      ? 'access-button access-button--primary'
                      : 'access-button access-rule-actions__remove'
                  }
                  disabled={vm.isSaving || vm.needsReload}
                >
                  {t(
                    vm.isSaving
                      ? 'common.status.saving'
                      : vm.selection.mode === 'edit'
                        ? 'common.actions.save'
                        : 'accessRoleRules.manage.remove',
                  )}
                </button>
              )}
            </div>
          </form>
        </Modal>
      )}
    </>
  )
}
