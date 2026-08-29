import useSchemeListSettingsEditor from './useSchemeListSettingsEditor'
import './schemeListWidgetSettings.css'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function SchemeListWidgetSettings({ presenter }) {
  const { t } = useTranslation()
  const { state, visibleItems } = useSchemeListSettingsEditor(presenter)

  const errorText =
    state.error?.message ||
    t(
      state.error?.code === 'unitRequired'
        ? 'dashboard.schemeList.errors.unitRequired'
        : 'dashboard.schemeList.errors.load',
    )

  return (
    <div className="scheme-list-settings">
      <div className="scheme-list-settings__header">
        <input
          type="search"
          className="scheme-list-settings__search"
          value={state.search}
          placeholder={t('dashboard.schemeList.search')}
          aria-label={t('dashboard.schemeList.search')}
          disabled={state.isLoading}
          onChange={(event) => presenter.changeSearch(event.target.value)}
        />

        <span className="scheme-list-settings__count">
          {t('dashboard.schemeList.selected', {
            count: state.selectedIds.length,
          })}
        </span>
      </div>

      {state.isLoading && (
        <p className="scheme-list-settings__status">
          {t('dashboard.schemeList.loading')}
        </p>
      )}

      {!state.isLoading && state.error && (
        <div className="scheme-list-settings__status">
          <p>{errorText}</p>

          <button
            type="button"
            className="scheme-list-settings__retry"
            onClick={() => presenter.load()}
          >
            {t('common.actions.retry')}
          </button>
        </div>
      )}

      {!state.isLoading && !state.error && visibleItems.length === 0 && (
        <p className="scheme-list-settings__status">
          {t('dashboard.schemeList.notFound')}
        </p>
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
