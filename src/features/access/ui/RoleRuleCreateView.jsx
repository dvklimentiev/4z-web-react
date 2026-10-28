import { useTranslation } from '../../../shared/lib/localization'
import useRoleRuleCreateViewModel from '../viewmodel/useRoleRuleCreateViewModel'
import GroupedFeatureSelect from './GroupedFeatureSelect'

export default function RoleRuleCreateView(props) {
  const { t } = useTranslation()
  const vm = useRoleRuleCreateViewModel(props)

  if (vm.permissionError) {
    return <p role="alert">{t('accessRoleRules.createForm.permissionError')}</p>
  }

  if (vm.isCheckingPermission) {
    return <p role="status">{t('common.status.loading')}</p>
  }

  if (!vm.canCreate) {
    return <p>{t('accessRoleRules.createForm.denied')}</p>
  }

  const errorKey =
    vm.error?.code === 1410
      ? 'denied'
      : vm.error?.code === 'RULE_ROLE_AMBIGUOUS'
        ? 'ambiguousRole'
        : vm.error?.code === 'RULE_CREATE_UNCONFIRMED'
          ? 'unconfirmed'
          : null

  if (!vm.isOpen) {
    return (
      <div>
        <button
          type="button"
          className="access-button access-button--primary"
          onClick={vm.open}
          disabled={vm.uncertain}
        >
          {t('accessRoleRules.createForm.add')}
        </button>

        {vm.uncertain && (
          <p role="alert">{t('accessRoleRules.createForm.unconfirmed')}</p>
        )}
      </div>
    )
  }

  function handleSubmit(event) {
    event.preventDefault()
    vm.submit()
  }

  return (
    <form
      className="access-role-form access-rule-create"
      onSubmit={handleSubmit}
    >
      <fieldset className="access-rule-create__fields" disabled={vm.isSaving}>
        <GroupedFeatureSelect
          featuresApi={props.featuresApi}
          features={vm.features}
          label={t('accessRoleRules.action')}
          placeholder={t('accessRoleRules.createForm.choose')}
          value={vm.values.featureName}
          valueField="name"
          required
          onChange={(value) => vm.change('featureName', value)}
        />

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
            onChange={(event) => vm.change('priority', event.target.value)}
          />
        </label>
      </fieldset>

      {vm.error && (
        <p role="alert" className="access-message access-message--error">
          {errorKey
            ? t(`accessRoleRules.createForm.${errorKey}`)
            : vm.error.message || t('accessRoleRules.createForm.saveError')}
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

        <button
          type="submit"
          className="access-button access-button--primary"
          disabled={vm.isSaving || vm.uncertain}
        >
          {t(vm.isSaving ? 'common.status.saving' : 'common.actions.save')}
        </button>
      </div>
    </form>
  )
}
