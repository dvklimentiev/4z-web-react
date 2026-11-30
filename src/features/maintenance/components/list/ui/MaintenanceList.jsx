import { useMemo, useState } from 'react'
import { useTranslation } from '../../../../../shared/lib/localization'
import useMaintenanceList from './useMaintenanceList'
import './maintenanceList.css'
import MaintenanceCreateForm from '../../create-form/ui/MaintenanceCreateForm'
import MaintenanceDetails from './MaintenanceDetails'
import useMaintenanceTypeNames from './useMaintenanceTypeNames'
import { readDate, filterItems } from './maintenanceFilters'
import DatePicker from 'react-datepicker'
import { format } from 'date-fns'
import { enUS, ru } from 'date-fns/locale'
import 'react-datepicker/dist/react-datepicker.css'
import '../../../../malfunctions/components/create-form/ui/malfunctionDatePicker.css'
import MaintenanceTypes from './MaintenanceTypes'
import MaintenanceBoard from './MaintenanceBoard'
import MaintenanceStatus from '../../../model/data/MaintenanceStatus'

export default function MaintenanceList({
  unitId,
  equipmentId,
  isAdmin = false,
}) {
  const { intlLocale, t } = useTranslation()
  const [view, setView] = useState('cards')
  const [isCreating, setIsCreating] = useState(false)
  const [showTypes, setShowTypes] = useState(false)
  const [typesRevision, setTypesRevision] = useState(0)

  const [selectedId, setSelectedId] = useState(null)

  const [filters, setFilters] = useState({
    search: '',
    type: '',
    status: '',
    from: '',
    to: '',
  })

  const [month, setMonth] = useState(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), 1)
  })

  const {
    items,
    isLoading,
    error,
    reload,
    changeStatus,
    isUpdating,
    updatingId,
    updateError,
  } = useMaintenanceList({
    unitId,
    equipmentId,
    dateStart: filters.from ? `${filters.from} 00:00:00` : null,
    dateFinish: filters.to ? `${filters.to} 23:59:59` : null,
  })

  const typeIds = [
    ...new Set([
      ...items.map((item) => Number(item.type)),
      Number(filters.type),
    ]),
  ].filter((id) => Number.isInteger(id) && id > 0)

  const typeNames = useMaintenanceTypeNames(typeIds, typesRevision)

  const typeOptions = typeIds
    .map((id) => ({
      id,
      name: typeNames[id] || t('maintenance.filters.typeFallback', { id }),
    }))
    .sort((a, b) => a.name.localeCompare(b.name, intlLocale))

  const invalidRange = Boolean(
    filters.from && filters.to && filters.from > filters.to,
  )

  const visibleItems = filterItems(items, filters)

  function changeFilter(event) {
    const { name, value } = event.target

    setFilters((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function changePeriod(dates) {
    const [from = null, to = null] = dates ?? []

    setFilters((current) => ({
      ...current,
      from: from ? format(from, 'yyyy-MM-dd') : '',
      to: to ? format(to, 'yyyy-MM-dd') : '',
    }))
  }

  function resetFilters() {
    setFilters({
      search: '',
      type: '',
      status: '',
      from: '',
      to: '',
    })
  }

  const dateFormatter = useMemo(
    () => new Intl.DateTimeFormat(intlLocale, { dateStyle: 'short' }),
    [intlLocale],
  )

  const monthLabel = new Intl.DateTimeFormat(intlLocale, {
    month: 'long',
    year: 'numeric',
  }).format(month)

  const daysInMonth = new Date(
    month.getFullYear(),
    month.getMonth() + 1,
    0,
  ).getDate()

  const datedItems = visibleItems.map((item) => ({
    ...item,
    parsedDate: readDate(item.date),
  }))

  const timelineItems = datedItems.filter(
    ({ parsedDate }) =>
      parsedDate &&
      parsedDate.getFullYear() === month.getFullYear() &&
      parsedDate.getMonth() === month.getMonth(),
  )

  const undatedCount = datedItems.filter((item) => !item.parsedDate).length

  const errorKey =
    error?.code === 'scopeRequired'
      ? 'maintenance.errors.scopeRequired'
      : error?.code === 'invalidResponse'
        ? 'maintenance.errors.invalidResponse'
        : 'maintenance.errors.load'

  function formatDate(value) {
    const date = readDate(value)

    return date ? dateFormatter.format(date) : '—'
  }

  function moveMonth(offset) {
    setMonth(
      (current) =>
        new Date(current.getFullYear(), current.getMonth() + offset, 1),
    )
  }

  if (showTypes && isAdmin === true) {
    return (
      <MaintenanceTypes
        unitId={unitId}
        isAdmin={isAdmin}
        onBack={() => {
          setShowTypes(false)
          setTypesRevision((value) => value + 1)
          reload()
        }}
      />
    )
  }

  if (isCreating) {
    return (
      <MaintenanceCreateForm
        isAdmin={isAdmin}
        unitId={unitId}
        equipmentId={equipmentId}
        onCancel={() => setIsCreating(false)}
        onSuccess={() => {
          reload()
          setIsCreating(false)
        }}
      />
    )
  }

  if (selectedId !== null) {
    return (
      <MaintenanceDetails
        key={selectedId}
        workId={selectedId}
        unitId={unitId}
        onBack={() => setSelectedId(null)}
        isAdmin={isAdmin}
        onChanged={reload}
      />
    )
  }

  return (
    <section className="maintenance-list" aria-busy={isLoading}>
      <div className="maintenance-toolbar">
        <div
          className="maintenance-view-switch"
          role="group"
          aria-label={t('maintenance.viewLabel')}
        >
          {['cards', 'timeline', 'board'].map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={view === value}
              onClick={() => setView(value)}
            >
              {t(`maintenance.views.${value}`)}
            </button>
          ))}
        </div>

        <div className="maintenance-create__actions">
          {isAdmin === true && (
            <button
              type="button"
              className="maintenance-control"
              onClick={() => setShowTypes(true)}
            >
              {t('maintenance.manage.types')}
            </button>
          )}
          <button
            type="button"
            className="maintenance-control"
            disabled={isLoading || error?.code === 'scopeRequired'}
            onClick={reload}
          >
            {t('maintenance.refresh')}
          </button>

          <button
            type="button"
            className="maintenance-control maintenance-control--primary"
            disabled={error?.code === 'scopeRequired'}
            onClick={() => setIsCreating(true)}
          >
            {t('maintenance.add')}
          </button>
        </div>
      </div>

      <div className="maintenance-filters">
        <label>
          <span>{t('maintenance.filters.search')}</span>
          <input
            type="search"
            name="search"
            value={filters.search}
            onChange={changeFilter}
            placeholder={t('maintenance.filters.searchPlaceholder')}
          />
        </label>

        <label>
          <span>{t('maintenance.create.type')}</span>
          <select
            name="type"
            value={filters.type}
            onChange={changeFilter}
            disabled={isLoading}
          >
            <option value="">{t('maintenance.filters.allTypes')}</option>

            {typeOptions.map((type) => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>{t('maintenance.fields.status')}</span>

          <select name="status" value={filters.status} onChange={changeFilter}>
            <option value="">{t('maintenance.filters.allStatuses')}</option>

            {Object.values(MaintenanceStatus).map((status) => (
              <option key={status} value={status}>
                {t(`maintenance.statuses.${status}`)}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>{t('maintenance.filters.period')}</span>

          <DatePicker
            selected={readDate(filters.from)}
            onChange={changePeriod}
            selectsRange
            startDate={readDate(filters.from)}
            endDate={readDate(filters.to)}
            locale={intlLocale.startsWith('ru') ? ru : enUS}
            dateFormat="dd.MM.yyyy"
            placeholderText={t('maintenance.filters.periodPlaceholder')}
            showMonthDropdown
            showYearDropdown
            dropdownMode="select"
            isClearable
            ariaLabelClose={t('maintenance.filters.clearPeriod')}
            clearButtonTitle={t('maintenance.filters.clearPeriod')}
            ariaInvalid={String(invalidRange)}
            ariaDescribedBy={
              invalidRange ? 'maintenance-date-error' : undefined
            }
            className="maintenance-period-input"
            calendarClassName="malfunction-date-picker__calendar"
            popperClassName="malfunction-date-picker__popper"
          />
        </label>

        <button
          type="button"
          className="maintenance-control"
          onClick={resetFilters}
        >
          {t('maintenance.filters.reset')}
        </button>
      </div>

      {invalidRange && (
        <p
          id="maintenance-date-error"
          className="maintenance-list__notice maintenance-list__notice--error"
          role="alert"
        >
          {t('maintenance.filters.invalidRange')}
        </p>
      )}

      {!isLoading && !error && !invalidRange && (
        <p className="maintenance-list__scope" role="status">
          {t('maintenance.filters.found', {
            count: visibleItems.length,
          })}
        </p>
      )}

      {view === 'timeline' && (
        <div className="maintenance-toolbar">
          <div className="maintenance-month">
            <button
              type="button"
              onClick={() => moveMonth(-1)}
              aria-label={t('maintenance.previousMonth')}
            >
              ‹
            </button>

            <span aria-live="polite">{monthLabel}</span>

            <button
              type="button"
              onClick={() => moveMonth(1)}
              aria-label={t('maintenance.nextMonth')}
            >
              ›
            </button>
          </div>
        </div>
      )}

      {updateError && (
        <p
          className="maintenance-list__notice maintenance-list__notice--error"
          role="alert"
        >
          {Number(updateError.code) === 404
            ? t('maintenance.manage.notFound')
            : updateError.message || t('maintenance.create.failed')}
        </p>
      )}

      {isLoading ? (
        <p className="maintenance-list__notice" role="status">
          {t('maintenance.loading')}
        </p>
      ) : error ? (
        <p
          className="maintenance-list__notice maintenance-list__notice--error"
          role="alert"
        >
          {error.message || t(errorKey)}
        </p>
      ) : invalidRange ? null : view === 'board' ? (
        <MaintenanceBoard
          items={visibleItems}
          onOpen={setSelectedId}
          formatDate={formatDate}
          onChangeStatus={changeStatus}
          isUpdating={isUpdating}
          updatingId={updatingId}
        />
      ) : visibleItems.length === 0 ? (
        <p className="maintenance-list__empty">
          {t(
            items.length === 0
              ? 'maintenance.emptyPage'
              : 'maintenance.filters.noResults',
          )}
        </p>
      ) : view === 'cards' ? (
        <div className="maintenance-list__items">
          {visibleItems.map((item) => (
            <article
              className="maintenance-list__card maintenance-work-card"
              data-status={item.status ?? 'unknown'}
              key={item.id}
            >
              <div className="maintenance-work-card__header">
                <span className="maintenance-work-card__number">
                  #{item.id}
                </span>

                <label
                  className="maintenance-work-card__status"
                  title={t('maintenance.fields.status')}
                >
                  <span
                    className="maintenance-work-card__status-dot"
                    aria-hidden="true"
                  />

                  <select
                    aria-label={`${t('maintenance.fields.status')}: ${
                      item.name || t('maintenance.unknownName')
                    }`}
                    value={item.status ?? MaintenanceStatus.UPCOMING}
                    disabled={isUpdating}
                    onChange={(event) => {
                      void changeStatus(item.id, event.target.value)
                    }}
                  >
                    {Object.values(MaintenanceStatus).map((status) => (
                      <option key={status} value={status}>
                        {t(`maintenance.statuses.${status}`)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <h3 className="maintenance-work-card__title">
                <button
                  type="button"
                  className="maintenance-work-link"
                  disabled={isUpdating}
                  onClick={() => setSelectedId(item.id)}
                >
                  {item.name || t('maintenance.unknownName')}
                </button>
              </h3>

              <p className="maintenance-work-card__description">
                {item.description || t('maintenance.details.noDescription')}
              </p>

              <dl className="maintenance-work-card__meta">
                <div>
                  <dt>{t('maintenance.fields.date')}</dt>
                  <dd>{formatDate(item.date)}</dd>
                </div>

                <div>
                  <dt>{t('maintenance.create.type')}</dt>
                  <dd>
                    {typeNames[Number(item.type)] ||
                      (item.type
                        ? t('maintenance.filters.typeFallback', {
                            id: item.type,
                          })
                        : '—')}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      ) : (
        <>
          {undatedCount > 0 && (
            <p className="maintenance-list__notice">
              {t('maintenance.withoutDate', { count: undatedCount })}
            </p>
          )}

          <div
            className="maintenance-timeline"
            style={{ '--days': daysInMonth }}
          >
            <div className="maintenance-timeline__row maintenance-timeline__header">
              <span className="maintenance-timeline__label">
                {t('maintenance.fields.name')}
              </span>

              {Array.from({ length: daysInMonth }, (_, index) => (
                <span key={index}>{index + 1}</span>
              ))}
            </div>

            {timelineItems.map((item) => {
              const name = item.name || t('maintenance.unknownName')
              const summary = [name, item.description, formatDate(item.date)]
                .filter(Boolean)
                .join('\n')

              return (
                <div className="maintenance-timeline__row" key={item.id}>
                  <span className="maintenance-timeline__label" title={name}>
                    {name}
                  </span>

                  <button
                    type="button"
                    className="maintenance-timeline__bar"
                    style={{
                      gridColumn: `${item.parsedDate.getDate() + 1} / span 1`,
                      gridRow: 1,
                    }}
                    onClick={() => setSelectedId(item.id)}
                    aria-label={t('maintenance.details.open', { name })}
                    title={summary}
                  >
                    {item.parsedDate.getDate()}
                  </button>
                </div>
              )
            })}
          </div>

          {timelineItems.length === 0 && (
            <p className="maintenance-list__empty">
              {t('maintenance.timelineEmpty')}
            </p>
          )}
        </>
      )}
    </section>
  )
}
