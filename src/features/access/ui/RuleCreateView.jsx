import { useId } from 'react'
import Modal from '../../../shared/ui/modal/Modal'
import { useTranslation } from '../../../shared/lib/localization'
import GroupedFeatureSelect from './GroupedFeatureSelect'

const errorKeys = {
  1401: 'invalid',
  1402: 'targetChanged',
  1403: 'targetChanged',
  1404: 'ambiguousRole',
  1407: 'invalid',
  1408: 'duplicate',
  1409: 'failed',
  1410: 'denied',
  RULE_VALUES_INVALID: 'invalid',
  RULE_OPTIONS_UNAVAILABLE: 'optionsError',
  RULE_ROLE_AMBIGUOUS: 'ambiguousRole',
  RULE_TARGET_CHANGED: 'targetChanged',
  RULE_CREATE_UNCONFIRMED: 'unconfirmed',
}

export default function RuleCreateView({ viewModel: vm }) {
  const { t } = useTranslation()
  const prefix = useId()
  const errorKey = errorKeys[vm.error?.code] || 'failed'

  const success = vm.notice?.key === 'created' || vm.notice?.key === 'reviewed'

  const targetOptions = vm.targets.map((item) => ({
    id: item.id,
    label: item.fullName ? `${item.fullName} · ${item.name}` : item.name,
  }))

  const subjectOptions = vm.subjects.map((item) => ({
    id: item.id,
    label:
      vm.values.subjectType === 'role'
        ? `${item.name} · ID: ${item.id} · ${
            item.unit === null
              ? t('accessRules.systemRole')
              : t('accessRules.unitValue', { id: item.unit })
          }`
        : `${
            item.name ||
            item.email ||
            t('accessRules.entityFallback', { id: item.id })
          } · ID: ${item.id}`,
  }))

  return (
    <>
      <header className="access-section__header">
        <h2 className="access-section__title">{t('accessRules.title')}</h2>

        {vm.canCreate && (
          <button
            type="button"
            className="access-button access-button--primary"
            disabled={!vm.canOpen}
            onClick={vm.open}
          >
            {t('accessRules.createForm.add')}
          </button>
        )}
      </header>

      {vm.permissionError && (
        <p role="alert" className="access-message access-message--error">
          {t('accessRules.createForm.permissionError')}
        </p>
      )}

      {!vm.isOpen && vm.notice && (
        <p
          role={success ? 'status' : 'alert'}
          className={
            success ? 'access-message' : 'access-message access-message--error'
          }
        >
          {t(`accessRules.createForm.${vm.notice.key}`, vm.notice)}
        </p>
      )}

      {vm.isOpen && (
        <Modal
          isOpen
          size="md"
          title={t('accessRules.createForm.title')}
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
            <p className="access-message">{t('accessRules.createForm.hint')}</p>

            <fieldset
              className="access-feature-form__fields"
              disabled={vm.locked}
            >
              <TypeChoices
                name={`${prefix}-target`}
                legend={t('accessRules.target')}
                value={vm.values.targetType}
                choices={['feature', 'group']}
                onChange={(value) => vm.change('targetType', value)}
              />

              {vm.values.targetType === 'feature' ? (
                <GroupedFeatureSelect
                  featuresApi={vm.featuresApi}
                  features={vm.targets}
                  label={t('accessRules.types.feature')}
                  placeholder={t('accessRules.createForm.choose')}
                  value={vm.values.targetId}
                  disabled={vm.optionsLoading}
                  onChange={(value) => vm.change('targetId', value)}
                />
              ) : (
                <EntitySelect
                  label={t('accessRules.types.group')}
                  options={targetOptions}
                  value={vm.values.targetId}
                  disabled={vm.optionsLoading}
                  onChange={(value) => vm.change('targetId', value)}
                />
              )}

              <TypeChoices
                name={`${prefix}-subject`}
                legend={t('accessRules.subject')}
                value={vm.values.subjectType}
                choices={['role', 'user']}
                onChange={(value) => vm.change('subjectType', value)}
              />

              <EntitySelect
                label={t(`accessRules.types.${vm.values.subjectType}`)}
                options={subjectOptions}
                value={vm.values.subjectId}
                disabled={vm.optionsLoading}
                onChange={(value) => vm.change('subjectId', value)}
              />

              <label className="access-field">
                <span>{t('accessRules.level')}</span>

                <select
                  className="access-input"
                  value={vm.values.level}
                  onChange={(event) => vm.change('level', event.target.value)}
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

            {vm.optionsLoading && (
              <p role="status">{t('common.status.loading')}</p>
            )}

            {vm.optionsError && (
              <p role="alert" className="access-message access-message--error">
                {t('accessRules.createForm.optionsError')}
              </p>
            )}

            {vm.error && (
              <p role="alert" className="access-message access-message--error">
                {t(`accessRules.createForm.${errorKey}`)}
              </p>
            )}

            {vm.notice?.key === 'unverified' && (
              <p role="alert" className="access-message access-message--error">
                {t('accessRules.createForm.unverified', vm.notice)}
              </p>
            )}

            <div className="access-form-actions">
              <button
                type="button"
                className="access-button"
                disabled={vm.isSaving}
                onClick={vm.close}
              >
                {t('common.actions.close')}
              </button>

              {vm.canCreate && (
                <button
                  type="submit"
                  className="access-button access-button--primary"
                  disabled={!vm.canSave}
                >
                  {t(
                    vm.isSaving
                      ? 'common.status.saving'
                      : 'common.actions.save',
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

function TypeChoices({ name, legend, value, choices, onChange }) {
  const { t } = useTranslation()

  return (
    <fieldset className="access-rule-create-choice">
      <legend>{legend}</legend>

      <div>
        {choices.map((choice) => (
          <label key={choice}>
            <input
              type="radio"
              name={name}
              value={choice}
              checked={value === choice}
              onChange={() => onChange(choice)}
            />

            <span>{t(`accessRules.types.${choice}`)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function EntitySelect({ label, options, value, disabled, onChange }) {
  const { t } = useTranslation()

  const missing =
    value !== '' && !options.some((item) => String(item.id) === value)

  return (
    <label className="access-field">
      <span>{label}</span>

      <select
        className="access-input"
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">{t('accessRules.createForm.choose')}</option>

        {missing && (
          <option value={value} disabled>
            {t('accessRules.entityFallback', { id: value })}
          </option>
        )}

        {options.map((item) => (
          <option key={item.id} value={item.id}>
            {item.label}
          </option>
        ))}
      </select>
    </label>
  )
}
