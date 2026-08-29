import useDocumentationWidget from './useDocumentationWidget'
import documentationSprite from '../../../../../assets/dashboard/documentation-sprite.svg'
import './documentationWidget.css'

export default function DocumentationWidget({ settings }) {
  const { state } = useDocumentationWidget({
    settings,
  })

  return (
    <article className="documentation-widget">
      <header className="documentation-widget__header">
        <h2 className="documentation-widget__title">Документация</h2>
      </header>

      <div className="documentation-widget__content" aria-live="polite">
        {state.error && (
          <p className="documentation-widget__status">{state.error}</p>
        )}

        {!state.error && state.links.length === 0 && (
          <p className="documentation-widget__status">Документы не выбраны</p>
        )}

        {!state.error && state.links.length > 0 && (
          <ul className="documentation-widget__list">
            {state.links.map((link) => (
              <li key={link.id} className="documentation-widget__item">
                <a
                  className="documentation-widget__link"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={link.title}
                >
                  <svg
                    className="documentation-widget__icon"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <use href={`${documentationSprite}#documentation-icon`} />
                  </svg>

                  <span className="documentation-widget__link-content">
                    <span className="documentation-widget__link-title">
                      {link.title}
                    </span>

                    <span className="documentation-widget__url">
                      {link.url}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
