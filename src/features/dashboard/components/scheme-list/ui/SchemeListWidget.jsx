import schemeIcon from '../../../../../assets/schemes/tree-item.png'
import useSchemeListWidget from './useSchemeListWidget'
import './schemeListWidget.css'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function SchemeListWidget({ presenter }) {
  const { t } = useTranslation()
  const state = useSchemeListWidget(presenter)

  const errorText =
    state.error?.message ||
    t(
      state.error?.code === 'unitRequired'
        ? 'dashboard.schemeList.errors.unitRequired'
        : 'dashboard.schemeList.errors.load',
    )

  return (
    <article className="scheme-list-widget" aria-busy={state.isLoading}>
      <header className="scheme-list-widget__header">
        <h2 className="scheme-list-widget__title">
          {t('dashboard.widgets.schemeList.title')}
        </h2>
      </header>

      <div className="scheme-list-widget__content" aria-live="polite">
        {state.isLoading && (
          <p className="scheme-list-widget__status">
            {t('dashboard.schemeList.loading')}
          </p>
        )}

        {!state.isLoading && state.error && (
          <div className="scheme-list-widget__status">
            <p>{errorText}</p>

            <button
              type="button"
              className="scheme-list-widget__retry"
              onClick={() => presenter.load()}
            >
              {t('common.actions.retry')}
            </button>
          </div>
        )}

        {!state.isLoading && !state.error && state.items.length === 0 && (
          <p className="scheme-list-widget__status">
            {t('dashboard.schemeList.empty')}
          </p>
        )}

        {!state.isLoading && !state.error && state.items.length > 0 && (
          <ul className="scheme-list-widget__list">
            {state.items.map((scheme) => (
              <li key={scheme.id} className="scheme-list-widget__item">
                <button
                  type="button"
                  className="scheme-list-widget__scheme"
                  onClick={() => presenter.openScheme(scheme.id)}
                >
                  <img
                    className="scheme-list-widget__icon"
                    src={schemeIcon}
                    alt=""
                  />

                  <span className="scheme-list-widget__scheme-content">
                    <span className="scheme-list-widget__scheme-name">
                      {scheme.name}
                    </span>

                    {scheme.description && (
                      <span className="scheme-list-widget__description">
                        {scheme.description}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
