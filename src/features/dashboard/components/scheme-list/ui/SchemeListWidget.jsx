import { useNavigate } from 'react-router-dom'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import schemeIcon from '../../../../../assets/img/svg/schemes-icon-tree.png'
import useSchemeListWidget from './useSchemeListWidget'
import './schemeListWidget.css'

export default function SchemeListWidget({ unitId, settings }) {
  const navigate = useNavigate()

  const { state, presenter } = useSchemeListWidget({
    connector: ajwsx,
    unitId,
    settings,
  })

  function openScheme(id) {
    navigate(`/schemes/${id}`)
  }

  return (
    <article className="scheme-list-widget" aria-busy={state.isLoading}>
      <header className="scheme-list-widget__header">
        <h2 className="scheme-list-widget__title">Схемы</h2>
      </header>

      <div className="scheme-list-widget__content" aria-live="polite">
        {state.isLoading && (
          <p className="scheme-list-widget__status">Загрузка...</p>
        )}

        {!state.isLoading && state.error && (
          <div className="scheme-list-widget__status">
            <p>{state.error}</p>

            <button
              type="button"
              className="scheme-list-widget__retry"
              onClick={() => presenter.load()}
            >
              Повторить
            </button>
          </div>
        )}

        {!state.isLoading && !state.error && state.items.length === 0 && (
          <p className="scheme-list-widget__status">Схемы не выбраны</p>
        )}

        {!state.isLoading && !state.error && state.items.length > 0 && (
          <ul className="scheme-list-widget__list">
            {state.items.map((scheme) => (
              <li key={scheme.id} className="scheme-list-widget__item">
                <button
                  type="button"
                  className="scheme-list-widget__scheme"
                  onClick={() => openScheme(scheme.id)}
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
