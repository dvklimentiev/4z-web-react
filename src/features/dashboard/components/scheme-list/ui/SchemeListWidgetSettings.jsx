import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import useSchemeListSettingsEditor from './useSchemeListSettingsEditor'
import './schemeListWidgetSettings.css'

export default function SchemeListWidgetSettings({
  unitId,
  settings,
  onChange,
}) {
  const { state, presenter, visibleItems } = useSchemeListSettingsEditor({
    connector: ajwsx,
    unitId,
    settings,
    onChange,
  })

  return (
    <div className="scheme-list-settings">
      <div className="scheme-list-settings__header">
        <input
          type="search"
          className="scheme-list-settings__search"
          value={state.search}
          placeholder="Поиск схем"
          aria-label="Поиск схем"
          disabled={state.isLoading}
          onChange={(event) => presenter.changeSearch(event.target.value)}
        />

        <span className="scheme-list-settings__count">
          Выбрано: {state.selectedIds.length}
        </span>
      </div>

      {state.isLoading && (
        <p className="scheme-list-settings__status">Загрузка схем...</p>
      )}

      {!state.isLoading && state.error && (
        <div className="scheme-list-settings__status">
          <p>{state.error}</p>

          <button
            type="button"
            className="scheme-list-settings__retry"
            onClick={() => presenter.load()}
          >
            Повторить
          </button>
        </div>
      )}

      {!state.isLoading && !state.error && visibleItems.length === 0 && (
        <p className="scheme-list-settings__status">Схемы не найдены</p>
      )}

      {!state.isLoading && !state.error && visibleItems.length > 0 && (
        <div className="scheme-list-settings__list">
          {visibleItems.map((scheme) => (
            <label key={scheme.id} className="scheme-list-settings__item">
              <input
                type="checkbox"
                className="scheme-list-settings__checkbox"
                checked={state.selectedIds.includes(Number(scheme.id))}
                onChange={() => presenter.toggleScheme(scheme.id)}
              />

              <span className="scheme-list-settings__item-content">
                <span className="scheme-list-settings__item-name">
                  {scheme.name}
                </span>

                {scheme.description && (
                  <span className="scheme-list-settings__item-description">
                    {scheme.description}
                  </span>
                )}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  )
}
