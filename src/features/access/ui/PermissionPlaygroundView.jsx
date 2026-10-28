import { useTranslation } from '../../../shared/lib/localization'
import { useId, useState } from 'react'

function formatValue(value) {
  return typeof value === 'string' || typeof value === 'number'
    ? String(value)
    : '—'
}

export default function PermissionPlaygroundView({ viewModel: vm }) {
  const { t } = useTranslation()
  const id = useId()
  const [isOpen, setIsOpen] = useState(false)
  const result = vm.result

  const details = result
    ? [
        ['reason', t(`accessPlayground.reasons.${result.reason}`)],
        ['priority', formatValue(result.priority)],
        ['ruleId', formatValue(result.ruleId)],
        [
          'source',
          ['role', 'user'].includes(result.source)
            ? t(`accessPlayground.sources.${result.source}`)
            : formatValue(result.source),
        ],
        ['subject', formatValue(result.subject)],
      ]
    : []

  return (
    <section className="access-playground" data-expanded={isOpen}>
      <button
        id={`${id}-toggle`}
        type="button"
        className="access-playground__toggle"
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        onClick={() => setIsOpen((current) => !current)}
      >
        <svg
          className="access-playground__arrow"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m9 5 7 7-7 7" />
        </svg>

        <span>{t('accessPlayground.title')}</span>
      </button>

      <div
        id={`${id}-panel`}
        className="access-playground__collapse"
        role="region"
        aria-labelledby={`${id}-toggle`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="access-playground__inner">
          <div className="access-playground__body">
            <p className="access-message">{t('accessPlayground.hint')}</p>

            <form
              className="access-toolbar"
              onSubmit={(event) => {
                event.preventDefault()
                vm.check()
              }}
            >
              <label className="access-field">
                <span>{t('accessPlayground.mode')}</span>

                <select
                  className="access-input"
                  value={vm.values.mode}
                  onChange={(event) => vm.change('mode', event.target.value)}
                >
                  <option value="self">{t('accessPlayground.self')}</option>
                  <option value="user">{t('accessPlayground.other')}</option>
                </select>
              </label>

              {vm.values.mode === 'user' && (
                <label className="access-field">
                  <span>{t('accessRules.user')}</span>

                  <select
                    className="access-input"
                    value={vm.values.userId}
                    disabled={vm.users.length === 0 || vm.optionsLoading}
                    onChange={(event) =>
                      vm.change('userId', event.target.value)
                    }
                  >
                    <option value="">
                      {t('accessRules.createForm.choose')}
                    </option>

                    {vm.values.userId !== '' &&
                      !vm.users.some(
                        (item) => String(item.id) === vm.values.userId,
                      ) && (
                        <option value={vm.values.userId} disabled>
                          {t('accessRules.entityFallback', {
                            id: vm.values.userId,
                          })}
                        </option>
                      )}

                    {vm.users.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.name ||
                          user.email ||
                          t('accessRules.entityFallback', {
                            id: user.id,
                          })}
                        {' · ID: '}
                        {user.id}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <label className="access-field">
                <span>{t('accessRules.feature')}</span>

                <select
                  className="access-input"
                  value={vm.values.featureName}
                  disabled={vm.features.length === 0 || vm.optionsLoading}
                  onChange={(event) =>
                    vm.change('featureName', event.target.value)
                  }
                >
                  <option value="">{t('accessRules.createForm.choose')}</option>

                  {vm.values.featureName !== '' &&
                    !vm.features.some(
                      (item) => item.name === vm.values.featureName,
                    ) && (
                      <option value={vm.values.featureName} disabled>
                        {vm.values.featureName}
                      </option>
                    )}

                  {vm.features.map((feature) => (
                    <option key={feature.id} value={feature.name}>
                      {feature.fullName
                        ? `${feature.fullName} · ${feature.name}`
                        : feature.name}
                    </option>
                  ))}
                </select>
              </label>

              {vm.canUse && (
                <button
                  type="submit"
                  className="access-button access-button--primary"
                  disabled={!vm.canCheck}
                >
                  {t('accessPlayground.check')}
                </button>
              )}

              <button
                type="button"
                className="access-button"
                onClick={vm.reloadPermission}
              >
                {t('accessPlayground.reloadPermission')}
              </button>
            </form>

            {(vm.permissionLoading || vm.optionsLoading || vm.isChecking) && (
              <p role="status" className="access-message">
                {t('common.status.loading')}
              </p>
            )}

            {vm.permissionError ? (
              <p role="alert" className="access-message access-message--error">
                {t('accessPlayground.permissionError')}
              </p>
            ) : (
              !vm.permissionLoading &&
              !vm.canUse && (
                <p role="alert" className="access-message">
                  {t('accessPlayground.noPermission')}
                </p>
              )
            )}

            {vm.optionsError && (
              <p role="alert" className="access-message access-message--error">
                {t('accessPlayground.optionsError')}
              </p>
            )}

            {vm.error && (
              <p role="alert" className="access-message access-message--error">
                {t(
                  vm.error.code === 1410
                    ? 'accessPlayground.requestDenied'
                    : 'accessPlayground.requestError',
                )}
              </p>
            )}

            {result && (
              <div role="status" className="access-playground__result">
                <strong
                  className={`access-badge access-rules__level--${
                    result.result === 1 ? 'allow' : 'deny'
                  }`}
                >
                  {t(
                    result.result === 1
                      ? 'accessPlayground.allowed'
                      : 'accessPlayground.denied',
                  )}
                </strong>

                <dl className="access-playground__details">
                  {details.map(([key, value]) => (
                    <div key={key}>
                      <dt>{t(`accessPlayground.fields.${key}`)}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
