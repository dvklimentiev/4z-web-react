import useDocumentationSettingsEditor from './useDocumentationSettingsEditor'
import './documentationWidgetSettings.css'

export default function DocumentationWidgetSettings({ settings, onChange }) {
  const { state, presenter } = useDocumentationSettingsEditor({
    settings,
    onChange,
  })

  function handleSubmit(event) {
    event.preventDefault()
    presenter.addCustomLink()
  }

  return (
    <div className="documentation-settings">
      <section className="documentation-settings__section">
        <h3 className="documentation-settings__heading">
          Предложенные документы
        </h3>

        {state.availableLinks.length === 0 && (
          <p className="documentation-settings__empty">Документы не найдены</p>
        )}

        {state.availableLinks.length > 0 && (
          <div className="documentation-settings__list">
            {state.availableLinks.map((link) => (
              <label key={link.id} className="documentation-settings__option">
                <input
                  type="checkbox"
                  className="documentation-settings__checkbox"
                  checked={state.selectedPresetIds.includes(link.id)}
                  onChange={() => presenter.togglePreset(link.id)}
                />

                <span className="documentation-settings__option-content">
                  <span className="documentation-settings__option-title">
                    {link.title}
                  </span>

                  <span className="documentation-settings__option-url">
                    {link.url}
                  </span>
                </span>
              </label>
            ))}
          </div>
        )}
      </section>

      <section className="documentation-settings__section">
        <h3 className="documentation-settings__heading">Собственные ссылки</h3>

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
                  aria-label={`Удалить ${link.title}`}
                  title="Удалить ссылку"
                  onClick={() => presenter.removeCustomLink(link.id)}
                >
                  Удалить
                </button>
              </li>
            ))}
          </ul>
        )}

        <form className="documentation-settings__form" onSubmit={handleSubmit}>
          <label className="documentation-settings__field">
            <span className="documentation-settings__label">Название</span>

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
            <span className="documentation-settings__label">Ссылка</span>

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
              {state.error}
            </p>
          )}

          <button type="submit" className="documentation-settings__add">
            Добавить ссылку
          </button>
        </form>
      </section>
    </div>
  )
}
