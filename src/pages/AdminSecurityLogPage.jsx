import { useCallback, useEffect, useMemo, useState } from 'react'
import Modal from '../shared/ui/modal/Modal'
import { fetchAdminSecurityLogs } from '../features/admin-security-log/api/adminSecurityLogApi'
import './adminSecurityLogPage.css'
import { useTranslation } from '../shared/lib/localization'

const typeOptions = [
  ['all', 'adminSecurityLog.types.all'],
  ['USER_ACCESS', 'adminSecurityLog.types.userAccess'],
  ['USER_SIGNUP', 'adminSecurityLog.types.userSignup'],
  ['PASSWORD_RECOVERY', 'adminSecurityLog.types.passwordRecovery'],
  ['RESET_PASSWORD', 'adminSecurityLog.types.resetPassword'],
  ['SET_PASSWORD', 'adminSecurityLog.types.setPassword'],
]

const resultOptions = [
  'all',
  '100',
  '101',
  '111',
  '121',
  '199',
  '200',
  '401',
  '402',
  '403',
  '404',
  '405',
  '406',
  '407',
  '408',
  '409',
  '413',
  '420',
  '421',
  '501',
  '502',
  '600',
  '611',
  '699',
]

const initialFilters = {
  search: '',
  type: 'all',
  result: 'all',
  period: 'all',
  dateStart: '',
  dateFinish: '',
}

function pad(value) {
  return String(value).padStart(2, '0')
}

function toDateInputValue(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function toMysqlDate(date, endOfDay = false) {
  return `${toDateInputValue(date)} ${endOfDay ? '23:59:59' : '00:00:00'}`
}

function getPeriodRange(filters) {
  const now = new Date()
  const start = new Date(now)
  const finish = new Date(now)

  if (filters.period === 'day') {
    return {
      dateStart: toMysqlDate(start),
      dateFinish: toMysqlDate(finish, true),
    }
  }

  if (filters.period === 'week') {
    const day = start.getDay() || 7
    start.setDate(start.getDate() - day + 1)
    return {
      dateStart: toMysqlDate(start),
      dateFinish: toMysqlDate(finish, true),
    }
  }

  if (filters.period === 'month') {
    start.setDate(1)
    return {
      dateStart: toMysqlDate(start),
      dateFinish: toMysqlDate(finish, true),
    }
  }

  if (filters.period === 'year') {
    start.setMonth(0, 1)
    return {
      dateStart: toMysqlDate(start),
      dateFinish: toMysqlDate(finish, true),
    }
  }

  if (filters.period === 'custom') {
    return {
      dateStart: filters.dateStart ? `${filters.dateStart} 00:00:00` : null,
      dateFinish: filters.dateFinish ? `${filters.dateFinish} 23:59:59` : null,
    }
  }

  return { dateStart: null, dateFinish: null }
}

function formatDateTime(value, intlLocale) {
  if (!value) return '-'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return date.toLocaleString(intlLocale)
}

function formatIp(value) {
  if (value === null || value === undefined || value === '') return '-'

  if (typeof value === 'number') {
    const ip = value >>> 0
    return [ip >>> 24, (ip >>> 16) & 255, (ip >>> 8) & 255, ip & 255].join('.')
  }

  return String(value)
}

function getResultLabel(value, t) {
  const resultId = String(value)

  if (!resultOptions.includes(resultId)) {
    return value || '-'
  }

  const label = t(`adminSecurityLog.results.${resultId}`)

  return resultId === 'all' ? label : `[${resultId}] ${label}`
}

function getTypeLabel(value, t) {
  const option = typeOptions.find(([id]) => String(id) === String(value))

  return option ? t(option[1]) : value || '-'
}

const ADMIN_SECURITY_LOG_ERROR_KEYS = {
  load: 'adminSecurityLog.errors.load',
}

export default function AdminSecurityLogPage() {
  const { t, intlLocale } = useTranslation()
  const [filters, setFilters] = useState(initialFilters)
  const [appliedFilters, setAppliedFilters] = useState(initialFilters)
  const [logs, setLogs] = useState([])
  const [page, setPage] = useState(0)
  const [selectedLog, setSelectedLog] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [hasMore, setHasMore] = useState(false)

  const errorText = error
    ? error.message ||
      t(
        ADMIN_SECURITY_LOG_ERROR_KEYS[error.code] ||
          ADMIN_SECURITY_LOG_ERROR_KEYS.load,
      )
    : ''

  const requestFilter = useMemo(() => {
    const period = getPeriodRange(appliedFilters)

    return {
      ...period,
      search: appliedFilters.search.trim() || null,
      type: appliedFilters.type,
      result: appliedFilters.result,
    }
  }, [appliedFilters])

  const loadLogs = useCallback(
    async (nextPage = 0, replace = false) => {
      setIsLoading(true)
      setError(null)

      try {
        const data = await fetchAdminSecurityLogs({
          ...requestFilter,
          page: nextPage,
        })

        setLogs((currentLogs) => (replace ? data : [...currentLogs, ...data]))
        setPage(nextPage)
        setHasMore(data.length > 0)
      } catch (err) {
        setError(err)
      } finally {
        setIsLoading(false)
      }
    },
    [requestFilter],
  )

  useEffect(() => {
    const timer = window.setTimeout(() => {
      loadLogs(0, true)
    }, 0)

    return () => window.clearTimeout(timer)
  }, [loadLogs])

  function changeFilter(name, value) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setAppliedFilters(filters)
  }

  function handleReset() {
    setFilters(initialFilters)
    setAppliedFilters(initialFilters)
  }

  return (
    <section className="admin-security-log-page">
      <header className="admin-security-log-page__header">
        <div>
          <h1>{t('adminSecurityLog.title')}</h1>
          <p>{t('adminSecurityLog.description')}</p>
        </div>
      </header>

      <form className="admin-security-log-filter" onSubmit={handleSubmit}>
        <input
          type="search"
          placeholder={t('adminSecurityLog.searchPlaceholder')}
          value={filters.search}
          onChange={(event) => changeFilter('search', event.target.value)}
        />

        <select
          value={filters.type}
          onChange={(event) => changeFilter('type', event.target.value)}
        >
          {typeOptions.map(([value, labelKey]) => (
            <option key={value} value={value}>
              {t(labelKey)}
            </option>
          ))}
        </select>

        <select
          value={filters.result}
          onChange={(event) => changeFilter('result', event.target.value)}
        >
          {resultOptions.map((value) => (
            <option key={value} value={value}>
              {getResultLabel(value, t)}
            </option>
          ))}
        </select>

        <select
          value={filters.period}
          onChange={(event) => changeFilter('period', event.target.value)}
        >
          <option value="all">{t('adminSecurityLog.periods.all')}</option>
          <option value="day">{t('adminSecurityLog.periods.day')}</option>
          <option value="week">{t('adminSecurityLog.periods.week')}</option>
          <option value="month">{t('adminSecurityLog.periods.month')}</option>
          <option value="year">{t('adminSecurityLog.periods.year')}</option>
          <option value="custom">{t('adminSecurityLog.periods.custom')}</option>
        </select>

        {filters.period === 'custom' && (
          <>
            <input
              type="date"
              value={filters.dateStart}
              onChange={(event) =>
                changeFilter('dateStart', event.target.value)
              }
            />
            <input
              type="date"
              value={filters.dateFinish}
              onChange={(event) =>
                changeFilter('dateFinish', event.target.value)
              }
            />
          </>
        )}

        <button type="submit">{t('adminSecurityLog.actions.apply')}</button>
        <button type="button" onClick={handleReset}>
          {t('adminSecurityLog.actions.reset')}
        </button>
      </form>

      {errorText && (
        <div className="admin-security-log-page__error">{errorText}</div>
      )}

      <div className="admin-security-log-table">
        <div className="admin-security-log-table__head">
          <span>ID</span>
          <span>{t('adminSecurityLog.columns.time')}</span>
          <span>{t('adminSecurityLog.columns.type')}</span>
          <span>{t('adminSecurityLog.columns.login')}</span>
          <span>{t('adminSecurityLog.columns.host')}</span>
          <span>{t('adminSecurityLog.columns.ipAddress')}</span>
          <span>{t('adminSecurityLog.columns.result')}</span>
        </div>

        {logs.map((log) => (
          <button
            type="button"
            className="admin-security-log-table__row"
            key={log.id}
            onClick={() => setSelectedLog(log)}
          >
            <span>{log.id}</span>
            <span>{formatDateTime(log.date, intlLocale)}</span>
            <span>{getTypeLabel(log.type, t)}</span>
            <span>{log.login || '-'}</span>
            <span>{log.hostname || '-'}</span>
            <span>{formatIp(log.ip)}</span>
            <span>{getResultLabel(log.result, t)}</span>
          </button>
        ))}

        {!isLoading && !logs.length && (
          <div className="admin-security-log-table__empty">
            {t('adminSecurityLog.states.empty')}
          </div>
        )}
      </div>

      <div className="admin-security-log-page__footer">
        {isLoading && <span>{t('adminSecurityLog.states.loading')}</span>}

        {!isLoading && hasMore && (
          <button type="button" onClick={() => loadLogs(page + 1)}>
            {t('adminSecurityLog.actions.loadMore')}
          </button>
        )}
      </div>

      <Modal
        isOpen={Boolean(selectedLog)}
        title={
          selectedLog
            ? t('adminSecurityLog.eventTitle', {
                id: selectedLog.id,
              })
            : ''
        }
        size="lg"
        onClose={() => setSelectedLog(null)}
      >
        {selectedLog && (
          <div className="admin-security-log-detail">
            <div>
              <span>{t('adminSecurityLog.columns.time')}</span>
              <strong>{formatDateTime(selectedLog.date, intlLocale)}</strong>
            </div>

            <div>
              <span>{t('adminSecurityLog.columns.eventType')}</span>
              <strong>{getTypeLabel(selectedLog.type, t)}</strong>
            </div>

            <div>
              <span>{t('adminSecurityLog.columns.login')}</span>
              <strong>{selectedLog.login || '-'}</strong>
            </div>

            <div>
              <span>{t('adminSecurityLog.columns.host')}</span>
              <strong>{selectedLog.hostname || '-'}</strong>
            </div>

            <div>
              <span>{t('adminSecurityLog.columns.ipAddress')}</span>
              <strong>{formatIp(selectedLog.ip)}</strong>
            </div>

            <div>
              <span>{t('adminSecurityLog.columns.result')}</span>
              <strong>{getResultLabel(selectedLog.result, t)}</strong>
            </div>

            <div>
              <span>{t('adminSecurityLog.columns.userId')}</span>
              <strong>{selectedLog.uid || selectedLog.userid || '-'}</strong>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
