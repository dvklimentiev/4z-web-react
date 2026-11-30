import { useState } from 'react'
import DatePicker from 'react-datepicker'
import { enUS, ru } from 'date-fns/locale'
import { useTranslation } from '../../../../../shared/lib/localization'
import useMaintenanceCalendar from './useMaintenanceCalendar'
import MaintenanceStatus from '../../../../maintenance/model/data/MaintenanceStatus'
import { readDate } from '../../../../maintenance/components/list/ui/maintenanceFilters'
import 'react-datepicker/dist/react-datepicker.css'
import './maintenanceCalendarWidget.css'

function dateKey(date) {
  const pad = (value) => String(value).padStart(2, '0')

  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
  ].join('-')
}

function createDemoItems() {
  const today = new Date()

  function dateAfter(days) {
    const date = new Date(today)
    date.setDate(date.getDate() + days)
    return dateKey(date)
  }

  // Порядок специально перемешан для проверки сортировки.
  return [
    {
      id: 'demo-1',
      name: 'Проверка соединений',
      date: dateAfter(7),
      status: 'upcoming',
    },
    {
      id: 'demo-2',
      name: 'Проверка датчика',
      date: dateAfter(0),
      status: 'upcoming',
    },
    {
      id: 'demo-3',
      name: 'Очистка оборудования',
      date: dateAfter(3),
      dateEnd: dateAfter(4),
      status: 'upcoming',
    },
    {
      id: 'demo-4',
      name: 'Проверка питания',
      date: dateAfter(0),
      status: 'progress',
    },
    {
      id: 'demo-5',
      name: 'Проверка датчика',
      date: dateAfter(0),
      status: 'upcoming',
    },
    {
      id: 'demo-6',
      name: 'Проверка датчика',
      date: dateAfter(0),
      status: 'upcoming',
    },
  ]
}

function includesDay(item, day) {
  return item.date <= day && (item.dateEnd || item.date) >= day
}

export default function MaintenanceCalendarWidget({ unitId }) {
  const { t, locale, intlLocale } = useTranslation()
  const [selectedDate, setSelectedDate] = useState(() => new Date())
  const { items, isLoading, error } = useMaintenanceCalendar(unitId)

  const tasks = items.flatMap((item) => {
    const date = readDate(item.date)

    if (!date) return []

    const dateEnd = readDate(item.dateEnd)

    return [
      {
        ...item,
        date: dateKey(date),
        dateEnd: dateEnd ? dateKey(dateEnd) : undefined,
        status: item.status ?? MaintenanceStatus.UPCOMING,
      },
    ]
  })

  const selectedKey = dateKey(selectedDate)
  const today = new Date()
  const todayKey = dateKey(today)

  const weekEnd = new Date(today)
  weekEnd.setDate(weekEnd.getDate() + 6)
  const weekEndKey = dateKey(weekEnd)

  const selectedItems = tasks.filter((item) => includesDay(item, selectedKey))

  const upcomingItems = tasks
    .filter(
      (item) =>
        item.status !== MaintenanceStatus.COMPLETED &&
        item.date <= weekEndKey &&
        (item.dateEnd || item.date) >= todayKey,
    )
    .sort((a, b) => a.date.localeCompare(b.date))

  const formatter = new Intl.DateTimeFormat(intlLocale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  function formatDate(value) {
    const [year, month, day] = value.split('-').map(Number)
    return formatter.format(new Date(year, month - 1, day))
  }

  function renderList(list, emptyKey) {
    if (isLoading) {
      return (
        <p className="maintenance-calendar-widget__empty" role="status">
          {t('maintenance.loading')}
        </p>
      )
    }

    if (error) {
      const errorKey =
        error.code === 'scopeRequired'
          ? 'maintenance.errors.scopeRequired'
          : error.code === 'invalidResponse'
            ? 'maintenance.errors.invalidResponse'
            : 'maintenance.errors.load'

      return (
        <p className="maintenance-calendar-widget__empty" role="alert">
          {t(errorKey)}
        </p>
      )
    }
    if (list.length === 0) {
      return <p className="maintenance-calendar-widget__empty">{t(emptyKey)}</p>
    }

    return (
      <ul className="maintenance-calendar-widget__list">
        {list.map((item) => (
          <li key={item.id} className="maintenance-calendar-widget__task">
            <strong>{item.name || t('maintenance.unknownName')}</strong>

            <span className="maintenance-calendar-widget__meta">
              <time dateTime={item.date}>{formatDate(item.date)}</time>

              {item.dateEnd && item.dateEnd !== item.date && (
                <>
                  {' — '}
                  <time dateTime={item.dateEnd}>
                    {formatDate(item.dateEnd)}
                  </time>
                </>
              )}
            </span>

            <span className="maintenance-calendar-widget__meta">
              {t(`maintenance.statuses.${item.status}`)}
            </span>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <article className="maintenance-calendar-widget">
      <header className="maintenance-calendar-widget__header">
        <h2 className="maintenance-calendar-widget__title">
          {t('dashboard.widgets.maintenanceCalendar.title')}
        </h2>
      </header>

      <div className="maintenance-calendar-widget__content">
        <div className="maintenance-calendar-widget__full">
          <div className="maintenance-calendar-widget__picker">
            <DatePicker
              inline
              selected={selectedDate}
              onChange={(date) => {
                if (date) setSelectedDate(date)
              }}
              locale={locale === 'ru' ? ru : enUS}
              calendarClassName="maintenance-calendar-widget__calendar"
              dayClassName={(date) =>
                tasks.some((item) => includesDay(item, dateKey(date)))
                  ? 'maintenance-calendar-widget__marked-day'
                  : undefined
              }
            />
          </div>

          <section aria-live="polite">
            <h3 className="maintenance-calendar-widget__subtitle">
              {formatter.format(selectedDate)}
            </h3>

            {renderList(
              selectedItems,
              'dashboard.maintenanceCalendar.emptyDay',
            )}
          </section>
        </div>

        <section className="maintenance-calendar-widget__compact">
          <h3 className="maintenance-calendar-widget__subtitle">
            {t('dashboard.maintenanceCalendar.upcoming')}
          </h3>

          {renderList(
            upcomingItems,
            'dashboard.maintenanceCalendar.emptyUpcoming',
          )}
        </section>
      </div>
    </article>
  )
}
