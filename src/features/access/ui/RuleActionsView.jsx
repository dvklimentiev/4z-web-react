import Modal from '../../../shared/ui/modal/Modal'
import { useTranslation } from '../../../shared/lib/localization'

export default function RuleActionsView({ viewModel: vm }) {
  const { t } = useTranslation()
  const rule = vm.selection?.rule
  const isEdit = vm.selection?.mode === 'edit'

  const errorKey =
    vm.error?.code === 1410
      ? 'denied'
      : vm.error?.code === 'RULE_MUTATION_UNCONFIRMED'
        ? 'unconfirmed'
        : vm.error?.code === 'RULE_VALUES_INVALID'
          ? 'invalid'
          : 'failed'

  const noticeIsSuccess = ['saved', 'removed', 'reloaded'].includes(vm.notice)

  return (
    <>
      {vm.permissionError && (
        <p role="alert" className="access-message access-message--error">
          {t('accessRules.manage.permissionError')}
        </p>
      )}

      {vm.notice && (
        <p
          role={noticeIsSuccess ? 'status' : 'alert'}
          className={
            noticeIsSuccess
              ? 'access-message'
              : 'access-message access-message--error'
          }
        >
          {t(`accessRules.manage.${vm.notice}`)}
        </p>
      )}

      {rule && (
        <Modal
          isOpen
          size="md"
          title={t(`accessRules.manage.${isEdit ? 'edit' : 'remove'}`)}
          overlayClassName="access-feature-modal"
          showDefaultAction={false}
          onClose={vm.isSaving ? undefined : vm.close}
        >
          <form
            className="access-feature-form"
            noValidate
            onSubmit={(event) => {
              event.preventDefault()
              vm.submit()
            }}
          >
            <RuleSummary rule={rule} />

            {isEdit ? (
              <>
                <p className="access-message">
                  {t('accessRules.manage.editHint')}
                </p>

                <fieldset
                  className="access-feature-form__fields"
                  disabled={vm.locked}
                >
                  <label className="access-field">
                    <span>{t('accessRules.level')}</span>

                    <select
                      className="access-input"
                      value={vm.values.level}
                      onChange={(event) =>
                        vm.change('level', event.target.value)
                      }
                    >
                      <option value="allow">{t('accessRules.allow')}</option>
                      <option value="deny">{t('accessRules.deny')}</option>
                    </select>
                  </label>

                  <label className="access-field">
                    <span>{t('accessRules.priority')}</span>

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
              </>
            ) : (
              <p>
                {t('accessRules.manage.confirmRemove', {
                  id: rule.id,
                })}
              </p>
            )}

            {vm.error && (
              <p role="alert" className="access-message access-message--error">
                {t(`accessRules.manage.${errorKey}`)}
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

              {(isEdit ? vm.canUpdate : vm.canRemove) && (
                <button
                  type="submit"
                  className={
                    isEdit
                      ? 'access-button access-button--primary'
                      : 'access-button access-rules__remove'
                  }
                  disabled={!vm.canSubmit}
                >
                  {t(
                    vm.isSaving
                      ? 'common.status.saving'
                      : isEdit
                        ? 'common.actions.save'
                        : 'accessRules.manage.remove',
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

export function RuleActionsCell({ viewModel: vm, rule }) {
  const { t } = useTranslation()

  if (!vm.hasActions) return null

  return (
    <td>
      <div className="access-rules__actions">
        {vm.canUpdate && (
          <button
            type="button"
            className="access-button"
            disabled={!vm.canOpen}
            onClick={() => vm.open('edit', rule)}
          >
            {t('accessRules.manage.edit')}
          </button>
        )}

        {vm.canRemove && (
          <button
            type="button"
            className="access-button access-rules__remove"
            disabled={!vm.canOpen}
            onClick={() => vm.open('remove', rule)}
          >
            {t('accessRules.manage.remove')}
          </button>
        )}
      </div>
    </td>
  )
}

function RuleSummary({ rule }) {
  const { t } = useTranslation()
  const isGroup = rule.featureGroup !== null
  const isUser = rule.user !== null

  const target = isGroup ? rule.actionGroup : rule.action
  const subject = isUser ? rule.userDetails : rule.roleDetails

  return (
    <div className="access-rules__summary">
      <strong>ID: {rule.id}</strong>

      <span>
        {t(`accessRules.types.${isGroup ? 'group' : 'feature'}`)}:{' '}
        {target?.fullName ||
          target?.name ||
          t('accessRules.entityFallback', {
            id: isGroup ? rule.featureGroup : rule.feature,
          })}
      </span>

      <span>
        {t(`accessRules.types.${isUser ? 'user' : 'role'}`)}:{' '}
        {subject?.name ||
          (isUser ? subject?.email : '') ||
          t('accessRules.entityFallback', {
            id: isUser ? rule.user : rule.role,
          })}
      </span>

      <span>{t('accessRules.unitValue', { id: rule.unit })}</span>
    </div>
  )
}
