import { useMemo } from 'react'
import { useTranslation } from '../../../../../shared/lib/localization'
import useMalfunctionListWidget from './useMalfunctionListWidget'
import './malfunctionListWidget.css'

const STATE_KEYS = {
  DETECTED: 'malfunctions.states.detected',
  IN_PROGRESS: 'malfunctions.states.inProgress',
  RESOLVED: 'malfunctions.states.resolved',
  CLOSED: 'malfunctions.states.closed',
}

export default function MalfunctionListWidget({ presenter }) {
  const { intlLocale, t } = useTranslation()
  const state = useMalfunctionListWidget(presenter)

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(intlLocale, {
        dateStyle: 'short',
        timeStyle: 'short',
      }),
    [intlLocale],
  )

  function formatDate(value) {
    if (!value) {
      return '—'
    }

    const date = value instanceof Date ? value : new Date(value)

    return Number.isNaN(date.getTime()) ? '—' : dateFormatter.format(date)
  }

  function formatLevel(value) {
    const level = Number(value)

    return Number.isInteger(level) && level >= 0 && level <= 9
      ? t('dashboard.malfunctionList.fields.level', {
          level: level + 1,
        })
      : '—'
  }

  function formatState(value) {
    const translationKey = STATE_KEYS[value]

    return translationKey ? t(translationKey) : '—'
  }

  const errorText =
    state.error?.message ||
    t(
      state.error?.code === 'unitRequired'
        ? 'dashboard.malfunctionList.errors.unitRequired'
        : 'dashboard.malfunctionList.errors.load',
    )

  return (
    <article className="malfunction-list-widget" aria-busy={state.isLoading}>
      <header className="malfunction-list-widget__header">
        <h2 className="malfunction-list-widget__title">
          {t('dashboard.widgets.malfunctions.title')}
        </h2>
      </header>

      <div className="malfunction-list-widget__content" aria-live="polite">
        {state.isLoading && (
          <p className="malfunction-list-widget__status">
            {t('dashboard.malfunctionList.loading')}
          </p>
        )}

        {!state.isLoading && state.error && (
          <div className="malfunction-list-widget__status">
            <p>{errorText}</p>

            <button
              type="button"
              className="malfunction-list-widget__retry"
              onClick={() => presenter.load()}
            >
              {t('common.actions.retry')}
            </button>
          </div>
        )}

        {!state.isLoading && !state.error && state.items.length === 0 && (
          <p className="malfunction-list-widget__status">
            {t('dashboard.malfunctionList.empty')}
          </p>
        )}

        {!state.isLoading && !state.error && state.items.length > 0 && (
          <ul className="malfunction-list-widget__list">
            {state.items.map((item) => {
              const name = item.name || t('malfunctions.list.unknownName')

              return (
                <li key={item.id} className="malfunction-list-widget__item">
                  <button
                    type="button"
                    className="malfunction-list-widget__button"
                    aria-label={t('dashboard.malfunctionList.open', { name })}
                    onClick={() => presenter.openMalfunction(item)}
                  >
                    <span className="malfunction-list-widget__main">
                      <span className="malfunction-list-widget__name">
                        {name}
                      </span>

                      <span className="malfunction-list-widget__state">
                        {formatState(item.state)}
                      </span>
                    </span>

                    {item.description && (
                      <span className="malfunction-list-widget__description">
                        {item.description}
                      </span>
                    )}

                    <span className="malfunction-list-widget__meta">
                      <span>{formatLevel(item.level)}</span>
                      <time dateTime={item.date?.toISOString?.()}>
                        {formatDate(item.date)}
                      </time>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </article>
  )
}
