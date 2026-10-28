import { useTranslation } from '../../../shared/lib/localization'
import {
  eventLevelOptions,
  eventTypeOptions,
  formatDateTime,
  formatValue,
  getAdminEquipmentErrorText,
  getEventLevelLabel,
  getEventTypeLabel,
} from './equipmentPresentation'

export default function AdminEquipmentEvents({ viewModel }) {
  const { t, intlLocale } = useTranslation()

  const {
    events,
    isEventsLoading,
    eventsError,
    eventFilters,
    changeEventFilter,
    applyEventFilters,
    resetEventFilters,
  } = viewModel

  const errorText = getAdminEquipmentErrorText(
    eventsError,
    'adminEquipmentEventsLoad',
    t,
  )

  function handleFilterChange(event) {
    const { name, value } = event.target
    changeEventFilter(name, value)
  }

  function handleFilterSubmit(event) {
    event.preventDefault()
    applyEventFilters()
  }

  return (
    <div className="admin-equipment-events" aria-busy={isEventsLoading}>
      <form
        className="admin-equipment-events__filters"
        onSubmit={handleFilterSubmit}
      >
        <select
          name="level"
          value={eventFilters.level}
          onChange={handleFilterChange}
          aria-label={t('adminEquipment.events.columns.level')}
        >
          {eventLevelOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {t(option.labelKey)}
            </option>
          ))}
        </select>

        <select
          name="type"
          value={eventFilters.type}
          onChange={handleFilterChange}
          aria-label={t('adminEquipment.events.columns.type')}
        >
          {eventTypeOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {t(option.labelKey)}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="dateStart"
          value={eventFilters.dateStart}
          onChange={handleFilterChange}
        />

        <input
          type="date"
          name="dateFinish"
          value={eventFilters.dateFinish}
          onChange={handleFilterChange}
        />

        <button type="submit" disabled={isEventsLoading}>
          {t('adminEquipment.events.actions.apply')}
        </button>

        <button
          type="button"
          disabled={isEventsLoading}
          onClick={resetEventFilters}
        >
          {t('adminEquipment.events.actions.reset')}
        </button>
      </form>

      {errorText && (
        <div className="admin-equipment-page__error" role="alert">
          {errorText}
        </div>
      )}

      {isEventsLoading ? (
        <div className="admin-equipment-table__empty" role="status">
          {t('adminEquipment.events.states.loading')}
        </div>
      ) : events.length ? (
        <div className="admin-equipment-events__table">
          <div className="admin-equipment-events__head">
            <span>{t('adminEquipment.events.columns.time')}</span>
            <span>{t('adminEquipment.events.columns.level')}</span>
            <span>{t('adminEquipment.events.columns.type')}</span>
            <span>{t('adminEquipment.events.columns.message')}</span>
          </div>

          {events.map((item, index) => (
            <div className="admin-equipment-events__row" key={item.id ?? index}>
              <span>{formatDateTime(item.date, intlLocale)}</span>
              <span>{getEventLevelLabel(item.level, t)}</span>
              <span>{getEventTypeLabel(item.type, t)}</span>
              <span>{formatValue(item.message)}</span>
            </div>
          ))}
        </div>
      ) : !errorText ? (
        <div className="admin-equipment-table__empty">
          {t('adminEquipment.events.states.empty')}
        </div>
      ) : null}
    </div>
  )
}
