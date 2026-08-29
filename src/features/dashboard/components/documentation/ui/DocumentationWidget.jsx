import useDocumentationWidget from './useDocumentationWidget'
import documentationSprite from '../../../../../assets/dashboard/documentation-sprite.svg'
import './documentationWidget.css'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function DocumentationWidget({ settings }) {
  const { t } = useTranslation()
  const { state } = useDocumentationWidget({
    settings,
  })

  const errorText =
    state.error?.message || t('dashboard.documentation.errors.initialize')

  function getLinkTitle(link) {
    return link.titleKey ? t(link.titleKey) : link.title
  }

  return (
    <article className="documentation-widget">
      <header className="documentation-widget__header">
        <h2 className="documentation-widget__title">
          {t('dashboard.widgets.documentation.title')}
        </h2>
      </header>

      <div className="documentation-widget__content" aria-live="polite">
        {state.error && (
          <p className="documentation-widget__status">{errorText}</p>
        )}

        {!state.error && state.links.length === 0 && (
          <p className="documentation-widget__status">
            {t('dashboard.documentation.empty')}
          </p>
        )}

        {!state.error && state.links.length > 0 && (
          <ul className="documentation-widget__list">
            {state.links.map((link) => {
              const linkTitle = getLinkTitle(link)

              return (
                <li key={link.id} className="documentation-widget__item">
                  <a
                    className="documentation-widget__link"
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={linkTitle}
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
                        {linkTitle}
                      </span>

                      <span className="documentation-widget__url">
                        {link.url}
                      </span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </article>
  )
}
