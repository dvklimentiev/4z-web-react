import { APP_RELEASE } from '../../../shared/config/appRelease'
import logo from '../../../assets/global/logo.png'
import './about.css'

export default function AboutView({ state, onReload }) {
  const { licenses, isLoading, error } = state

  return (
    <section className="about-page" aria-labelledby="about-page-title">
      <div className="about-page__content">
        <header className="about-page__heading">
          <h1 id="about-page-title">О приложении</h1>
        </header>

        <section
          className="about-page__product"
          aria-labelledby="about-product-title"
        >
          <img className="about-page__logo" src={logo} alt="" />

          <div className="about-page__product-info">
            <h2 id="about-product-title">4Z-Диспетчер</h2>

            <p className="about-page__version">Версия {APP_RELEASE.version}</p>
          </div>
        </section>

        <section
          className="about-page__section"
          aria-labelledby="about-licenses-title"
        >
          <div className="about-page__section-heading">
            <h2 id="about-licenses-title">Сведения о подписке</h2>
          </div>

          <div className="about-page__licenses" aria-live="polite">
            {isLoading && (
              <div className="about-page__state" role="status">
                Загрузка сведений о лицензиях...
              </div>
            )}

            {!isLoading && error && (
              <div
                className="about-page__state about-page__state--error"
                role="alert"
              >
                <p>{error}</p>

                <button
                  type="button"
                  className="about-page__retry"
                  onClick={onReload}
                >
                  Повторить
                </button>
              </div>
            )}

            {!isLoading && !error && licenses.length === 0 && (
              <div className="about-page__state">
                Активные профессиональные подписки отсутствуют
              </div>
            )}

            {!isLoading && !error && licenses.length > 0 && (
              <div className="about-page__license-list">
                {licenses.map((license, index) => (
                  <article
                    className="about-page__license"
                    key={license.id ?? `${license.type}-${index}`}
                  >
                    <div className="about-page__license-heading">
                      <h3>{license.name}</h3>

                      <span
                        className={
                          `about-page__status ` +
                          `about-page__status--${license.status}`
                        }
                      >
                        {license.statusLabel}
                      </span>
                    </div>

                    <dl className="about-page__license-details">
                      <div>
                        <dt>Тип</dt>
                        <dd>{license.typeLabel}</dd>
                      </div>

                      <div>
                        <dt>Действует до</dt>
                        <dd>{license.expiresAtLabel}</dd>
                      </div>

                      <div>
                        <dt>Осталось дней</dt>
                        <dd>{license.daysRemainingLabel}</dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section
          className="about-page__section"
          aria-labelledby="about-release-title"
        >
          <div className="about-page__section-heading">
            <h2 id="about-release-title">Что нового в {APP_RELEASE.version}</h2>
          </div>

          <div className="about-page__release">
            <div className="about-page__release-list">
              {APP_RELEASE.changes.map((change, changeIndex) => (
                <article
                  className="about-page__release-item"
                  key={`${APP_RELEASE.id}-${changeIndex}`}
                >
                  <h3>{change.title}</h3>

                  <ul className="about-page__release-details">
                    {change.details.map((detail, detailIndex) => {
                      const detailText =
                        typeof detail === 'string' ? detail : detail.text

                      const detailImage =
                        typeof detail === 'string' ? null : detail.image

                      const detailImageAlt =
                        typeof detail === 'string'
                          ? ''
                          : (detail.imageAlt ?? '')

                      return (
                        <li
                          key={`${APP_RELEASE.id}-${changeIndex}-${detailIndex}`}
                        >
                          <span>{detailText}</span>

                          {detailImage && (
                            <img
                              className="about-page__release-image"
                              src={detailImage}
                              alt={detailImageAlt}
                              loading="lazy"
                            />
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <footer className="about-page__links">
          <a href="https://4zdisp.chelzeo.ru/" target="_blank" rel="noreferrer">
            Сайт продукта
          </a>

          <a href="https://www.chelzeo.ru/" target="_blank" rel="noreferrer">
            Сайт разработчика
          </a>
        </footer>
      </div>
    </section>
  )
}
