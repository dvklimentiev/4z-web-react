import { useEffect, useState } from 'react'
import {
  fetchEquipmentCertificates,
  fetchEvents,
  fetchSensorParameters,
  fetchEquipmentParameters,
} from '../api/equipmentsApi'
import strokeBackIcon from '../../../assets/img/svg/stroke-back.svg'
import Loader from '../../../shared/ui/loader/Loader'
import { fetchScheme } from '../../schemes/api/schemesApi'
import EquipmentOverview from './EquipmentOverview'
import CertificateDetailModal from './CertificateDetailModal'
import EventDetailModal from './EventDetailModal'

const equipmentTabs = [
  { id: 'overview', label: 'Обзор' },
  { id: 'options', label: 'Свойства' },
  { id: 'certificates', label: 'Сертификаты' },
  { id: 'events', label: 'События' },
  { id: 'permissions', label: 'Разрешения' },
]

const sensorTabs = [
  { id: 'overview', label: 'Основное' },
  { id: 'options', label: 'Дополнительно' },
  { id: 'parameters', label: 'Параметры' },
  { id: 'events', label: 'События' },
]

const eventLevels = [
  { value: 'all', label: 'Все уровни' },
  { value: 'error', label: 'Ошибка' },
  { value: 'info', label: 'Информация' },
  { value: 'warn', label: 'Предупреждение' },
]

const equipmentEventTypes = [
  { value: 'all', label: 'Все типы' },
  { value: 'equipment.onError', label: 'Ошибка' },
  { value: 'equipment.unSubscribed', label: 'Связь утеряна' },
  { value: 'equipment.onSubscribe', label: 'Связь установлена' },
  { value: 'equipment.changeOptions', label: 'Настройки изменены' },
]

const sensorEventTypes = [
  { value: 'all', label: 'Все типы' },
  { value: 'sensor.onError', label: 'Ошибка' },
  { value: 'sensor.onClose', label: 'Связь утеряна' },
  { value: 'sensor.onSubscribe', label: 'Связь установлена' },
  { value: 'sensor.update', label: 'Настройки изменены' },
]

const eventPeriods = [
  { value: 'all', label: 'За всё время' },
  { value: 'day', label: 'За сегодня' },
  { value: 'week', label: 'За неделю' },
  { value: 'month', label: 'За месяц' },
  { value: 'year', label: 'За год' },
  { value: 'custom', label: 'Произвольный период' },
]

function formatSqlDate(date, endOfDay = false) {
  const value = new Date(date)

  value.setHours(endOfDay ? 23 : 0, endOfDay ? 59 : 0, endOfDay ? 59 : 0, 0)

  const pad = (number) => String(number).padStart(2, '0')

  return [
    `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}`,
    `${pad(value.getHours())}:${pad(value.getMinutes())}:${pad(value.getSeconds())}`,
  ].join(' ')
}

function getPeriodRange(period) {
  if (period === 'all' || period === 'custom') {
    return { dateStart: null, dateFinish: null }
  }

  const today = new Date()
  const start = new Date(today)

  if (period === 'week') {
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7))
  }

  if (period === 'month') {
    start.setDate(1)
  }

  if (period === 'year') {
    start.setMonth(0, 1)
  }

  return {
    dateStart: formatSqlDate(start),
    dateFinish: formatSqlDate(today, true),
  }
}

function formatValue(value) {
  if (value === null || value === undefined || value === '') {
    return '—'
  }

  if (typeof value === 'boolean') {
    return value ? 'Да' : 'Нет'
  }

  return String(value)
}

function formatDateValue(value) {
  if (!value) return null

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat('ru-RU', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).format(date)
}

function PropertyList({ rows }) {
  return (
    <dl className="equipment-detail__properties">
      {rows.map((row) => (
        <div className="equipment-detail__property" key={row.label}>
          <dt>{row.label}</dt>
          <dd>{formatValue(row.value)}</dd>
        </div>
      ))}
    </dl>
  )
}

function ParametersTable({ rows }) {
  if (!rows.length) {
    return (
      <p className="equipment-detail__placeholder">Параметры отсутствуют</p>
    )
  }

  return (
    <div className="equipment-parameters">
      <div className="equipment-parameters__row equipment-parameters__header">
        <span>ID</span>
        <span>Название</span>
        <span>Свойство</span>
        <span>Тип</span>
        <span>Единица</span>
      </div>

      {rows.map((row, index) => (
        <div
          className="equipment-parameters__row"
          key={row.parameterId ?? row.id ?? index}
        >
          <span>{formatValue(row.parameterId ?? row.id)}</span>
          <span>{formatValue(row.parameter ?? row.name)}</span>
          <span>{formatValue(row.property)}</span>
          <span>{formatValue(row.type)}</span>
          <span>{formatValue(row.unit)}</span>
        </div>
      ))}
    </div>
  )
}

function EventsTable({ rows, onSelect }) {
  if (!rows.length) {
    return <p className="equipment-detail__placeholder">События отсутствуют</p>
  }

  return (
    <div className="equipment-events">
      <div className="equipment-events__row equipment-events__header">
        <span>Время</span>
        <span>Уровень</span>
        <span>Тип</span>
        <span>Сообщение</span>
      </div>

      {rows.map((row, index) => (
        <div
          className="equipment-events__row"
          key={row.id ?? index}
          onClick={() => onSelect(row)}
        >
          <span>{formatValue(row.date ?? row.time)}</span>
          <span>{formatValue(row.level)}</span>
          <span>{formatValue(row.type)}</span>
          <span>{formatValue(row.message)}</span>
        </div>
      ))}
    </div>
  )
}

function CertificatesTable({ rows, onSelect }) {
  if (!rows.length) {
    return (
      <p className="equipment-detail__placeholder">Сертификаты отсутствуют</p>
    )
  }

  return (
    <div className="equipment-certificates">
      <div className="equipment-certificates__row equipment-certificates__header">
        <span>ID</span>
        <span>Дата</span>
        <span>CA</span>
        <span>Срок действия</span>
        <span>Тип</span>
        <span>Состояние</span>
      </div>

      {rows.map((row, index) => (
        <div
          className="equipment-certificates__row"
          key={row.id ?? index}
          onClick={() => onSelect(row)}
        >
          <span>{formatValue(row.id)}</span>
          <span>{formatValue(row.time ?? row.date)}</span>
          <span>{formatValue(row.ca)}</span>
          <span>{formatValue(row.expiry)}</span>
          <span>{formatValue(row.type)}</span>
          <span>{formatValue(row.state)}</span>
        </div>
      ))}
    </div>
  )
}

export default function EquipmentDetail({ data, type, onClose }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [parameters, setParameters] = useState(null)
  const [parametersError, setParametersError] = useState('')
  const [isParametersLoading, setIsParametersLoading] = useState(false)
  const isEquipment = type === 'equipment'
  const tabs = isEquipment ? equipmentTabs : sensorTabs
  const [events, setEvents] = useState(null)
  const [eventsError, setEventsError] = useState('')
  const [isEventsLoading, setIsEventsLoading] = useState(false)
  const [certificates, setCertificates] = useState(null)
  const [certificatesError, setCertificatesError] = useState('')
  const [isCertificatesLoading, setIsCertificatesLoading] = useState(false)

  const [overviewScheme, setOverviewScheme] = useState(null)
  const [overviewParameters, setOverviewParameters] = useState(null)
  const [overviewError, setOverviewError] = useState('')
  const [isOverviewLoading, setIsOverviewLoading] = useState(isEquipment)
  const [selectedCertificate, setSelectedCertificate] = useState(null)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [eventFilter, setEventFilter] = useState({
    level: 'all',
    type: 'all',
    period: 'all',
    dateStart: '',
    dateFinish: '',
  })

  useEffect(() => {
    if (!isEquipment) {
      return
    }

    let isCancelled = false

    setOverviewScheme(null)
    setOverviewParameters(null)
    setOverviewError('')
    setIsOverviewLoading(true)

    async function loadScheme() {
      if (!data.schema) {
        return
      }

      try {
        const scheme = await fetchScheme(data.schema)

        if (!isCancelled) {
          setOverviewScheme(scheme)
        }
      } catch (requestError) {
        if (!isCancelled) {
          setOverviewError(
            `Не удалось загрузить схему: ${requestError.message}`,
          )
        }
      } finally {
        if (!isCancelled) {
          setIsOverviewLoading(false)
        }
      }
    }

    async function loadParameters() {
      try {
        const equipmentParameters = await fetchEquipmentParameters(data.id)

        if (!isCancelled) {
          setOverviewParameters(equipmentParameters)
        }
      } catch (requestError) {
        if (!isCancelled) {
          setOverviewError((current) =>
            [current, `Не удалось загрузить параметры: ${requestError.message}`]
              .filter(Boolean)
              .join('. '),
          )
        }
      } finally {
        if (!isCancelled) {
          setIsOverviewLoading(false)
        }
      }
    }

    loadScheme()
    loadParameters()

    return () => {
      isCancelled = true
    }
  }, [data.id, data.schema, isEquipment])

  async function loadEvents(filter = eventFilter) {
    setIsEventsLoading(true)
    setEventsError('')

    try {
      setEvents(await fetchEvents(data.id, type, filter))
    } catch (requestError) {
      setEventsError(requestError.message)
    } finally {
      setIsEventsLoading(false)
    }
  }

  function handleEventFilterChange(name, value) {
    let nextFilter = {
      ...eventFilter,
      [name]: value,
    }

    if (name === 'period') {
      nextFilter = {
        ...nextFilter,
        ...getPeriodRange(value),
      }
    }

    setEventFilter(nextFilter)

    if (nextFilter.period !== 'custom') {
      loadEvents(nextFilter)
    }
  }

  async function handleTabChange(tabId) {
    setActiveTab(tabId)

    if (
      tabId === 'parameters' &&
      !isEquipment &&
      parameters === null &&
      !isParametersLoading
    ) {
      setIsParametersLoading(true)
      setParametersError('')

      try {
        setParameters(await fetchSensorParameters(data.id))
      } catch (requestError) {
        setParametersError(requestError.message)
      } finally {
        setIsParametersLoading(false)
      }
    }

    if (tabId === 'events' && events === null && !isEventsLoading) {
      loadEvents()
    }

    if (
      tabId === 'certificates' &&
      isEquipment &&
      certificates === null &&
      !isCertificatesLoading
    ) {
      setIsCertificatesLoading(true)
      setCertificatesError('')

      try {
        setCertificates(await fetchEquipmentCertificates(data.uid ?? data.uin))
      } catch (requestError) {
        setCertificatesError(requestError.message)
      } finally {
        setIsCertificatesLoading(false)
      }
    }
  }
  const overviewRows = isEquipment
    ? [
        { label: 'ID', value: data.id },
        { label: 'Серийный номер', value: data.uid || data.uin },
        { label: 'Модель', value: data.model_name },
        { label: 'Дата производства', value: formatDateValue(data.date_made) },
        { label: 'Дата продажи', value: data.date_distrib },
      ]
    : [
        { label: 'ID', value: data.id },
        { label: 'Номер', value: data.num },
        { label: 'MAC-адрес', value: data.address },
        { label: 'Производитель', value: data.manufacturer },
        { label: 'Версия ПО', value: data.firmware },
        { label: 'Дата производства', value: formatDateValue(data.made) },
      ]

  const optionRows =
    type === 'equipment'
      ? [
          { label: 'Модель', value: data.model_name },
          { label: 'Документация', value: data.docs },
          { label: 'UID', value: data.uid },
          {
            label: 'Дата производства',
            value: formatDateValue(data.date_made),
          },
          { label: 'Тип модели', value: data.kind },
          { label: 'Переносное', value: data.is_portable },
          { label: 'Название', value: data.name },
          { label: 'Организация', value: data.units_name ?? data.unit },
          { label: 'Описание', value: data.description },
          { label: 'Локация', value: data.location },
        ]
      : [
          { label: 'Название', value: data.name },
          { label: 'Номер', value: data.num },
          { label: 'Производитель', value: data.manufacturer },
          { label: 'Прошивка', value: data.firmware },
        ]

  return (
    <article className="equipment-detail">
      <header className="equipment-detail__header">
        <button
          className="equipment-detail__back"
          type="button"
          onClick={onClose}
          aria-label="Назад"
        >
          <img src={strokeBackIcon} alt="" />
        </button>

        <h2>{data.name || 'Без названия'}</h2>
      </header>

      <nav className="equipment-detail__tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={
              activeTab === tab.id
                ? 'equipment-detail__tab equipment-detail__tab--active'
                : 'equipment-detail__tab'
            }
            onClick={() => handleTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="equipment-detail__content">
        {activeTab === 'overview' && isEquipment && isOverviewLoading && (
          <Loader className="equipment-detail__placeholder" />
        )}

        {activeTab === 'overview' && isEquipment && !isOverviewLoading && (
          <>
            {overviewError && (
              <p className="equipment-detail__placeholder">{overviewError}</p>
            )}

            <EquipmentOverview
              scheme={overviewScheme}
              parameters={overviewParameters}
            />
          </>
        )}

        {activeTab === 'overview' && !isEquipment && (
          <PropertyList rows={overviewRows} />
        )}
        {activeTab === 'options' && <PropertyList rows={optionRows} />}
        {activeTab === 'parameters' && isParametersLoading && (
          <Loader className="equipment-detail__placeholder" />
        )}

        {activeTab === 'parameters' && parametersError && (
          <p className="equipment-detail__placeholder">{parametersError}</p>
        )}

        {activeTab === 'parameters' && parameters && (
          <ParametersTable rows={parameters} />
        )}

        {activeTab === 'events' && (
          <div className="equipment-events__filters">
            <select
              value={eventFilter.level}
              onChange={(event) =>
                handleEventFilterChange('level', event.target.value)
              }
            >
              {eventLevels.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <select
              value={eventFilter.type}
              onChange={(event) =>
                handleEventFilterChange('type', event.target.value)
              }
            >
              {(isEquipment ? equipmentEventTypes : sensorEventTypes).map(
                (option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ),
              )}
            </select>

            <select
              value={eventFilter.period}
              onChange={(event) =>
                handleEventFilterChange('period', event.target.value)
              }
            >
              {eventPeriods.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            {eventFilter.period === 'custom' && (
              <>
                <input
                  type="date"
                  value={eventFilter.dateStart || ''}
                  onChange={(event) =>
                    setEventFilter((current) => ({
                      ...current,
                      dateStart: event.target.value,
                    }))
                  }
                />

                <input
                  type="date"
                  value={eventFilter.dateFinish || ''}
                  onChange={(event) =>
                    setEventFilter((current) => ({
                      ...current,
                      dateFinish: event.target.value,
                    }))
                  }
                />

                <button
                  type="button"
                  onClick={() =>
                    loadEvents({
                      ...eventFilter,
                      dateStart: eventFilter.dateStart
                        ? formatSqlDate(eventFilter.dateStart)
                        : null,
                      dateFinish: eventFilter.dateFinish
                        ? formatSqlDate(eventFilter.dateFinish, true)
                        : null,
                    })
                  }
                >
                  Применить
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => {
                const emptyFilter = {
                  level: 'all',
                  type: 'all',
                  period: 'all',
                  dateStart: null,
                  dateFinish: null,
                }

                setEventFilter(emptyFilter)
                loadEvents(emptyFilter)
              }}
            >
              Очистить фильтр
            </button>
          </div>
        )}

        {activeTab === 'events' && isEventsLoading && (
          <Loader className="equipment-detail__placeholder" />
        )}

        {activeTab === 'events' && eventsError && (
          <p className="equipment-detail__placeholder">{eventsError}</p>
        )}

        {activeTab === 'events' && events && (
          <EventsTable rows={events} onSelect={setSelectedEvent} />
        )}

        {activeTab === 'certificates' && isCertificatesLoading && (
          <Loader className="equipment-detail__placeholder" />
        )}

        {activeTab === 'certificates' && certificatesError && (
          <p className="equipment-detail__placeholder">{certificatesError}</p>
        )}

        {activeTab === 'certificates' && certificates && (
          <CertificatesTable
            rows={certificates}
            onSelect={setSelectedCertificate}
          />
        )}

        {activeTab === 'permissions' && (
          <p className="equipment-detail__placeholder">
            Управление разрешениями пока не поддерживается сервером
          </p>
        )}

        {![
          'overview',
          'options',
          'parameters',
          'events',
          'certificates',
          'permissions',
        ].includes(activeTab) && (
          <p className="equipment-detail__placeholder">
            Раздел будет перенесён следующим этапом
          </p>
        )}
      </div>

      <CertificateDetailModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
      <EventDetailModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </article>
  )
}
