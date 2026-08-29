import { useMemo } from 'react'
import { APP_RELEASE } from '../../../shared/config/appRelease'
import logo from '../../../assets/global/logo.png'
import './about.css'
import {
  getLocalizedText,
  useTranslation,
} from '../../../shared/lib/localization'

export default function AboutView({ state, onReload }) {
  const { intlLocale, locale, t } = useTranslation()
  const { licenses, isLoading, error } = state

  const dateFormatter = useMemo(
    () => new Intl.DateTimeFormat(intlLocale),
    [intlLocale],
  )

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(intlLocale),
    [intlLocale],
  )

  function formatDate(value) {
    if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
      return t('about.subscription.noData')
    }

    return dateFormatter.format(value)
  }

  function formatDays(value) {
    if (!Number.isFinite(value)) {
      return t('about.subscription.noData')
    }

    return numberFormatter.format(value)
  }

  function getLicenseType(license) {
    if (license.isProfessional) {
      return t('about.subscription.professionalVersion')
    }

    return license.type || t('about.subscription.noData')
  }

  return (
    <section className="about-page" aria-labelledby="about-page-title">
      <div className="about-page__content">
        <header className="about-page__heading">
          <h1 id="about-page-title">{t('about.title')}</h1>
        </header>

        <section
          className="about-page__product"
          aria-labelledby="about-product-title"
        >
          <img className="about-page__logo" src={logo} alt="" />

          <div className="about-page__product-info">
            <h2 id="about-product-title">{t('product.name')}</h2>

            <p className="about-page__version">
              {t('about.version', {
                version: APP_RELEASE.version,
              })}
            </p>
          </div>
        </section>

        <section
          className="about-page__section"
          aria-labelledby="about-licenses-title"
        >
          <div className="about-page__section-heading">
            <h2 id="about-licenses-title">{t('about.subscription.title')}</h2>
          </div>

          <div className="about-page__licenses" aria-live="polite">
            {isLoading && (
              <div className="about-page__state" role="status">
                {t('about.subscription.loading')}
              </div>
            )}

            {!isLoading && error && (
              <div
                className="about-page__state about-page__state--error"
                role="alert"
              >
                <p>{error.message || t('about.errors.loadSubscriptions')}</p>

                <button
                  type="button"
                  className="about-page__retry"
                  onClick={onReload}
                >
                  {t('about.actions.retry')}
                </button>
              </div>
            )}

            {!isLoading && !error && licenses.length === 0 && (
              <div className="about-page__state">
                {t('about.subscription.empty')}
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
                      <h3>
                        {license.name ||
                          t('about.subscription.professionalVersion')}
                      </h3>

                      <span
                        className={
                          `about-page__status ` +
                          `about-page__status--${license.status}`
                        }
                      >
                        {t(`about.subscription.statuses.${license.status}`)}
                      </span>
                    </div>

                    <dl className="about-page__license-details">
                      <div>
                        <dt>{t('about.subscription.fields.type')}</dt>
                        <dd>{getLicenseType(license)}</dd>
                      </div>

                      <div>
                        <dt>{t('about.subscription.fields.expiresAt')}</dt>
                        <dd>{formatDate(license.expiresAt)}</dd>
                      </div>

                      <div>
                        <dt>{t('about.subscription.fields.daysRemaining')}</dt>
                        <dd>{formatDays(license.daysRemaining)}</dd>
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
            <h2 id="about-release-title">
              {t('about.releaseTitle', {
                version: APP_RELEASE.version,
              })}
            </h2>
          </div>

          <div className="about-page__release">
            <div className="about-page__release-list">
              {APP_RELEASE.changes.map((change, changeIndex) => (
                <article
                  className="about-page__release-item"
                  key={`${APP_RELEASE.id}-${changeIndex}`}
                >
                  <h3>{getLocalizedText(change.title, locale)}</h3>

                  <ul className="about-page__release-details">
                    {change.details.map((detail, detailIndex) => {
                      const detailTextSource =
                        typeof detail === 'string' ? detail : detail.text

                      const detailText = getLocalizedText(
                        detailTextSource,
                        locale,
                      )

                      const detailImage =
                        typeof detail === 'string' ? null : detail.image

                      const detailImageAlt =
                        typeof detail === 'string'
                          ? ''
                          : getLocalizedText(detail.imageAlt, locale)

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
            {t('about.links.product')}
          </a>

          <a href="https://www.chelzeo.ru/" target="_blank" rel="noreferrer">
            {t('about.links.developer')}
          </a>
        </footer>
      </div>
    </section>
  )
}
