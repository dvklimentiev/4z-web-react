import useDocumentationSettingsEditor from './useDocumentationSettingsEditor'
import './documentationWidgetSettings.css'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function DocumentationWidgetSettings({ settings, onChange }) {
  const { t } = useTranslation()
  const { state, presenter } = useDocumentationSettingsEditor({
    settings,
    onChange,
  })

  const errorKeys = {
    togglePreset: 'dashboard.documentation.errors.togglePreset',
    titleRequired: 'dashboard.documentation.errors.titleRequired',
    urlRequired: 'dashboard.documentation.errors.urlRequired',
    invalidUrl: 'dashboard.documentation.errors.invalidUrl',
  }

  const errorText =
    state.error?.message ||
    t(errorKeys[state.error?.code] || 'dashboard.documentation.errors.update')

  function getLinkTitle(link) {
    return link.titleKey ? t(link.titleKey) : link.title
  }

  function handleSubmit(event) {
    event.preventDefault()
    presenter.addCustomLink()
  }

  return (
    <div className="documentation-settings">
      <section className="documentation-settings__section">
        <h3 className="documentation-settings__heading">
          {t('dashboard.documentation.suggested')}
        </h3>

        {state.availableLinks.length === 0 && (
          <p className="documentation-settings__empty">
            {t('dashboard.documentation.notFound')}
          </p>
        )}

        {state.availableLinks.length > 0 && (
          <div className="documentation-settings__list">
            {state.availableLinks.map((link) => {
              const linkTitle = getLinkTitle(link)

              return (
                <label key={link.id} className="documentation-settings__option">
                  <input
                    type="checkbox"
                    className="documentation-settings__checkbox"
                    checked={state.selectedPresetIds.includes(link.id)}
                    onChange={() => presenter.togglePreset(link.id)}
                  />

                  <span className="documentation-settings__option-content">
                    <span className="documentation-settings__option-title">
                      {linkTitle}
                    </span>

                    <span className="documentation-settings__option-url">
                      {link.url}
                    </span>
                  </span>
                </label>
              )
            })}
          </div>
        )}
      </section>

      <section className="documentation-settings__section">
        <h3 className="documentation-settings__heading">
          {t('dashboard.documentation.customLinks')}
        </h3>

        {state.customLinks.length > 0 && (
          <ul className="documentation-settings__custom-list">
            {state.customLinks.map((link) => (
              <li key={link.id} className="documentation-settings__custom-item">
                <span className="documentation-settings__custom-content">
                  <span className="documentation-settings__custom-title">
                    {link.title}
                  </span>

                  <span className="documentation-settings__custom-url">
                    {link.url}
                  </span>
                </span>

                <button
                  type="button"
                  className="documentation-settings__remove"
                  aria-label={t(
                    'dashboard.documentation.actions.removeLinkLabel',
                    { title: link.title },
                  )}
                  title={t('dashboard.documentation.actions.removeLink')}
                  onClick={() => presenter.removeCustomLink(link.id)}
                >
                  {t('dashboard.documentation.actions.removeLink')}
                </button>
              </li>
            ))}
          </ul>
        )}

        <form className="documentation-settings__form" onSubmit={handleSubmit}>
          <label className="documentation-settings__field">
            <span className="documentation-settings__label">
              {t('dashboard.documentation.fields.title')}
            </span>

            <input
              type="text"
              className="documentation-settings__input"
              value={state.customTitle}
              autoComplete="off"
              onChange={(event) =>
                presenter.changeCustomTitle(event.target.value)
              }
            />
          </label>

          <label className="documentation-settings__field">
            <span className="documentation-settings__label">
              {t('dashboard.documentation.fields.url')}
            </span>

            <input
              type="text"
              inputMode="url"
              className="documentation-settings__input"
              value={state.customUrl}
              autoComplete="off"
              onChange={(event) =>
                presenter.changeCustomUrl(event.target.value)
              }
            />
          </label>

          {state.error && (
            <p className="documentation-settings__error" role="alert">
              {errorText}
            </p>
          )}

          <button type="submit" className="documentation-settings__add">
            {t('dashboard.documentation.actions.addLink')}
          </button>
        </form>
      </section>
    </div>
  )
}
