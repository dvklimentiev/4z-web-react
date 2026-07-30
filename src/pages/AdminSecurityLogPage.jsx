import { useCallback, useEffect, useMemo, useState } from 'react'
import Modal from '../shared/ui/modal/Modal'
import { fetchAdminSecurityLogs } from '../features/admin-security-log/api/adminSecurityLogApi'
import './adminSecurityLogPage.css'

const typeOptions = [
  ['all', 'Все'],
  ['USER_ACCESS', 'Доступ пользователя'],
  ['USER_SIGNUP', 'Регистрация пользователя'],
  ['PASSWORD_RECOVERY', 'Запрос восстановления пароля'],
  ['RESET_PASSWORD', 'Пароль восстановлен'],
  ['SET_PASSWORD', 'Пароль установлен'],
]

const resultOptions = [
  ['all', 'Все'],
  ['100', '[100] Recovery successful'],
  ['101', '[101] Verification code sent'],
  ['111', '[111] Incorrect verification code'],
  ['121', '[121] Incorrect email address'],
  ['199', '[199] Unknown error'],
  ['200', '[200] Authentication successful'],
  ['401', '[401] The account is blocked'],
  ['402', '[402] Incorrect type of data'],
  ['403', '[403] Incorrect api key'],
  ['404', '[404] Incorrect login or password'],
  ['405', '[405] Incorrect equipment UIN'],
  ['406', '[406] Master equipment is unsubscribe'],
  ['407', '[407] Master equipment is undefined'],
  ['408', '[408] Incorrect sensor ID'],
  ['409', '[409] This peer is unsubscribe'],
  ['413', '[413] Exceeded number of attempts'],
  ['420', '[420] This equipment is already subscribed'],
  ['421', '[421] This equipment is blocked'],
  ['501', '[501] Number of connections exceeded'],
  ['502', '[502] Trow unknown error'],
  ['600', '[600] Signup successful'],
  ['611', '[611] Invalid input data format'],
  ['699', '[699] Unknown error'],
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

function formatDateTime(value) {
  if (!value) return '-'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return date.toLocaleString('ru-RU')
}

function formatIp(value) {
  if (value === null || value === undefined || value === '') return '-'

  if (typeof value === 'number') {
    const ip = value >>> 0
    return [ip >>> 24, (ip >>> 16) & 255, (ip >>> 8) & 255, ip & 255].join('.')
  }

  return String(value)
}

function getResultLabel(value) {
  const option = resultOptions.find(([id]) => String(id) === String(value))
  return option ? option[1] : value || '-'
}

export default function AdminSecurityLogPage() {
  const [filters, setFilters] = useState(initialFilters)
  const [appliedFilters, setAppliedFilters] = useState(initialFilters)
  const [logs, setLogs] = useState([])
  const [page, setPage] = useState(0)
  const [selectedLog, setSelectedLog] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [hasMore, setHasMore] = useState(false)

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
      setError('')

      try {
        const data = await fetchAdminSecurityLogs({
          ...requestFilter,
          page: nextPage,
        })

        setLogs((currentLogs) => (replace ? data : [...currentLogs, ...data]))
        setPage(nextPage)
        setHasMore(data.length > 0)
      } catch (err) {
        setError(err.message)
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
          <h1>Журнал безопасности</h1>
          <p>События авторизации, регистрации и восстановления доступа</p>
        </div>
      </header>

      <form className="admin-security-log-filter" onSubmit={handleSubmit}>
        <input
          type="search"
          placeholder="Поиск"
          value={filters.search}
          onChange={(event) => changeFilter('search', event.target.value)}
        />

        <select
          value={filters.type}
          onChange={(event) => changeFilter('type', event.target.value)}
        >
          {typeOptions.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>

        <select
          value={filters.result}
          onChange={(event) => changeFilter('result', event.target.value)}
        >
          {resultOptions.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>

        <select
          value={filters.period}
          onChange={(event) => changeFilter('period', event.target.value)}
        >
          <option value="all">За все время</option>
          <option value="day">За сегодня</option>
          <option value="week">За неделю</option>
          <option value="month">За месяц</option>
          <option value="year">За год</option>
          <option value="custom">Произвольный</option>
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

        <button type="submit">Применить</button>
        <button type="button" onClick={handleReset}>
          Сбросить
        </button>
      </form>

      {error && <div className="admin-security-log-page__error">{error}</div>}

      <div className="admin-security-log-table">
        <div className="admin-security-log-table__head">
          <span>ID</span>
          <span>Время</span>
          <span>Тип</span>
          <span>Логин</span>
          <span>Хост</span>
          <span>IP адрес</span>
          <span>Результат</span>
        </div>

        {logs.map((log) => (
          <button
            type="button"
            className="admin-security-log-table__row"
            key={log.id}
            onClick={() => setSelectedLog(log)}
          >
            <span>{log.id}</span>
            <span>{formatDateTime(log.date)}</span>
            <span>{log.type || '-'}</span>
            <span>{log.login || '-'}</span>
            <span>{log.hostname || '-'}</span>
            <span>{formatIp(log.ip)}</span>
            <span>{log.result || '-'}</span>
          </button>
        ))}

        {!isLoading && !logs.length && (
          <div className="admin-security-log-table__empty">
            Записи не найдены
          </div>
        )}
      </div>

      <div className="admin-security-log-page__footer">
        {isLoading && <span>Загрузка...</span>}

        {!isLoading && hasMore && (
          <button type="button" onClick={() => loadLogs(page + 1)}>
            Загрузить еще
          </button>
        )}
      </div>

      <Modal
        isOpen={Boolean(selectedLog)}
        title={selectedLog ? `Событие #${selectedLog.id}` : ''}
        size="lg"
        onClose={() => setSelectedLog(null)}
      >
        {selectedLog && (
          <div className="admin-security-log-detail">
            <div>
              <span>ID</span>
              <strong>{selectedLog.id}</strong>
            </div>
            <div>
              <span>Время</span>
              <strong>{formatDateTime(selectedLog.date)}</strong>
            </div>
            <div>
              <span>Тип события</span>
              <strong>{selectedLog.type || '-'}</strong>
            </div>
            <div>
              <span>Логин</span>
              <strong>{selectedLog.login || '-'}</strong>
            </div>
            <div>
              <span>Хост</span>
              <strong>{selectedLog.hostname || '-'}</strong>
            </div>
            <div>
              <span>IP адрес</span>
              <strong>{formatIp(selectedLog.ip)}</strong>
            </div>
            <div>
              <span>Результат</span>
              <strong>{getResultLabel(selectedLog.result)}</strong>
            </div>
            <div>
              <span>ID пользователя</span>
              <strong>{selectedLog.uid || selectedLog.userid || '-'}</strong>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
