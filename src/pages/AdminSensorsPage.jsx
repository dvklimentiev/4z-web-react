import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  checkAdminSensor,
  createAdminSensor,
  fetchAdminSensorEvents,
  fetchAdminSensorPairedEquipment,
  fetchAdminSensorParameters,
  findAdminSensors,
  getAdminSensor,
  removeAdminSensor,
  updateAdminSensorOptions,
} from '../features/admin-sensors/api/adminSensorsApi'
import './adminSensorsPage.css'

const ownedOptions = [
  { value: 'all', label: 'Все' },
  { value: 'owned', label: 'Сопряжены' },
  { value: 'unowned', label: 'Не сопряжены' },
]

const tabs = [
  { id: 'overview', label: 'Обзор' },
  { id: 'options', label: 'Настройки' },
  { id: 'parameters', label: 'Параметры' },
  { id: 'events', label: 'События' },
  { id: 'paired', label: 'Сопряжение' },
]

function formatValue(value) {
  if (value === null || value === undefined || value === '') return '-'
  return String(value)
}

function formatDate(value) {
  if (!value) return '-'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat('ru-RU').format(date)
}

function formatDateTime(value) {
  if (!value) return '-'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat('ru-RU', {
    dateStyle: 'short',
    timeStyle: 'medium',
  }).format(date)
}

function createSensorForm() {
  return {
    address: '',
    id: '',
    num: '',
    name: '',
    manufacturer: '',
    firmware: '',
    date_made: '',
    date_distrib: '',
  }
}

function createOptionsForm(sensor = {}) {
  return {
    num: sensor.num || '',
    name: sensor.name || '',
    manufacturer: sensor.manufacturer || '',
    firmware: sensor.firmware || '',
  }
}

function formatDateForServer(value) {
  return value ? `${value} 00:00:00` : null
}

function isSensorPaired(sensor) {
  return (
    Number(sensor?.owner) > 0 ||
    Number(sensor?.device) > 0 ||
    Number(sensor?.permission) > 0
  )
}

export default function AdminSensorsPage() {
  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [owned, setOwned] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [actionError, setActionError] = useState('')
  const [busyId, setBusyId] = useState(null)

  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [createForm, setCreateForm] = useState(() => createSensorForm())
  const [isCreating, setIsCreating] = useState(false)

  const [selectedSensor, setSelectedSensor] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [isDetailLoading, setIsDetailLoading] = useState(false)
  const [detailError, setDetailError] = useState('')

  const [optionsForm, setOptionsForm] = useState(() => createOptionsForm())
  const [isOptionsSaving, setIsOptionsSaving] = useState(false)

  const [parameters, setParameters] = useState([])
  const [isParametersLoading, setIsParametersLoading] = useState(false)
  const [parametersError, setParametersError] = useState('')

  const [events, setEvents] = useState([])
  const [isEventsLoading, setIsEventsLoading] = useState(false)
  const [eventsError, setEventsError] = useState('')

  const [pairedEquipment, setPairedEquipment] = useState([])
  const [isPairedLoading, setIsPairedLoading] = useState(false)
  const [pairedError, setPairedError] = useState('')

  const filters = useMemo(
    () => ({
      search: search.trim() || null,
      page: 0,
    }),
    [search],
  )

  const filteredItems = useMemo(() => {
    return items.filter((sensor) => {
      const paired = isSensorPaired(sensor)

      if (owned === 'owned' && !paired) {
        return false
      }

      if (owned === 'unowned' && paired) {
        return false
      }

      return true
    })
  }, [items, owned])

  const loadSensors = useCallback(
    async (nextFilters = filters) => {
      setIsLoading(true)
      setLoadError('')

      try {
        const data = await findAdminSensors(nextFilters)
        setItems(data)
      } catch (error) {
        setLoadError(error.message)
      } finally {
        setIsLoading(false)
      }
    },
    [filters],
  )

  useEffect(() => {
    const timer = setTimeout(() => {
      loadSensors()
    }, 250)

    return () => clearTimeout(timer)
  }, [loadSensors])

  function handleCreateChange(event) {
    const { name, value } = event.target

    setCreateForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function handleCreateSubmit(event) {
    event.preventDefault()

    if (!createForm.address.trim()) {
      setActionError('Введите MAC адрес')
      return
    }

    setIsCreating(true)
    setActionError('')

    try {
      await checkAdminSensor(createForm.address.trim())

      await createAdminSensor({
        ...createForm,
        address: createForm.address.trim(),
        date_made: formatDateForServer(createForm.date_made),
        date_distrib: formatDateForServer(createForm.date_distrib),
      })

      setIsCreateOpen(false)
      setCreateForm(createSensorForm())
      await loadSensors(filters)
    } catch (error) {
      setActionError(error.message)
    } finally {
      setIsCreating(false)
    }
  }

  async function openSensorDetail(sensor) {
    setSelectedSensor(null)
    setActiveTab('overview')
    setDetailError('')
    setIsDetailLoading(true)

    try {
      const detail = await getAdminSensor(sensor.id)
      setSelectedSensor(detail)
      setOptionsForm(createOptionsForm(detail))
    } catch (error) {
      setDetailError(error.message)
    } finally {
      setIsDetailLoading(false)
    }
  }

  function closeDetail() {
    setSelectedSensor(null)
    setActiveTab('overview')
    setParameters([])
    setEvents([])
    setPairedEquipment([])
  }

  function handleOptionsChange(event) {
    const { name, value } = event.target

    setOptionsForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function handleOptionsSubmit(event) {
    event.preventDefault()

    if (!selectedSensor?.id) return

    setIsOptionsSaving(true)
    setDetailError('')

    try {
      await updateAdminSensorOptions(selectedSensor.id, optionsForm)

      const detail = await getAdminSensor(selectedSensor.id)
      setSelectedSensor(detail)
      setOptionsForm(createOptionsForm(detail))
      await loadSensors(filters)
    } catch (error) {
      setDetailError(error.message)
    } finally {
      setIsOptionsSaving(false)
    }
  }

  async function loadParameters(sensor = selectedSensor) {
    if (!sensor?.id) return

    setIsParametersLoading(true)
    setParametersError('')

    try {
      const data = await fetchAdminSensorParameters(sensor.id)
      setParameters(data)
    } catch (error) {
      setParametersError(error.message)
    } finally {
      setIsParametersLoading(false)
    }
  }

  async function loadEvents(sensor = selectedSensor) {
    if (!sensor?.id) return

    setIsEventsLoading(true)
    setEventsError('')

    try {
      const data = await fetchAdminSensorEvents(sensor.id)
      setEvents(data)
    } catch (error) {
      setEventsError(error.message)
    } finally {
      setIsEventsLoading(false)
    }
  }

  async function loadPaired(sensor = selectedSensor) {
    if (!sensor?.id) return

    setIsPairedLoading(true)
    setPairedError('')

    try {
      const data = await fetchAdminSensorPairedEquipment(sensor)
      setPairedEquipment(data)
    } catch (error) {
      setPairedError(error.message)
    } finally {
      setIsPairedLoading(false)
    }
  }

  function handleTabChange(tab) {
    setActiveTab(tab)

    if (tab === 'parameters') loadParameters()
    if (tab === 'events') loadEvents()
    if (tab === 'paired') loadPaired()
  }

  async function handleRemove(sensor) {
    if (!window.confirm(`Удалить датчик #${sensor.id}?`)) return

    setBusyId(sensor.id)
    setActionError('')

    try {
      await removeAdminSensor(sensor.id)
      setItems((current) => current.filter((item) => item.id !== sensor.id))
    } catch (error) {
      setActionError(error.message)
    } finally {
      setBusyId(null)
    }
  }

  return (
    <section className="admin-sensors-page">
      <header className="admin-sensors-page__header">
        <div>
          <h1>Датчики</h1>
          <p>Список датчиков и их сопряжение с оборудованием</p>
        </div>

        <button type="button" onClick={() => setIsCreateOpen(true)}>
          Добавить датчик
        </button>
      </header>

      <div className="admin-sensors-page__filters">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Поиск по названию, MAC, производителю"
        />

        <select
          value={owned}
          onChange={(event) => setOwned(event.target.value)}
        >
          {ownedOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {actionError && (
        <div className="admin-sensors-page__error">{actionError}</div>
      )}
      {loadError && (
        <div className="admin-sensors-page__error">{loadError}</div>
      )}

      <div className="admin-sensors-table">
        <div className="admin-sensors-table__head">
          <span>ID</span>
          <span>MAC адрес</span>
          <span>Название</span>
          <span>№</span>
          <span>Производитель</span>
          <span>ПО</span>
          <span>Сопряжение</span>
          <span></span>
        </div>

        {isLoading ? (
          <div className="admin-sensors-table__empty">Загрузка датчиков...</div>
        ) : filteredItems.length ? (
          filteredItems.map((sensor) => (
            <div
              className="admin-sensors-table__row"
              key={sensor.id}
              onClick={() => openSensorDetail(sensor)}
            >
              <span>{formatValue(sensor.id)}</span>
              <span>{formatValue(sensor.address)}</span>
              <span>{formatValue(sensor.name)}</span>
              <span>{formatValue(sensor.num)}</span>
              <span>{formatValue(sensor.manufacturer)}</span>
              <span>{formatValue(sensor.firmware)}</span>
              <span>{isSensorPaired(sensor) ? 'Сопряжен' : 'Не сопряжен'}</span>
              <span>
                <button
                  type="button"
                  disabled={busyId === sensor.id}
                  onClick={(event) => {
                    event.stopPropagation()
                    handleRemove(sensor)
                  }}
                >
                  Удалить
                </button>
              </span>
            </div>
          ))
        ) : (
          <div className="admin-sensors-table__empty">Датчики не найдены</div>
        )}
      </div>

      {isCreateOpen && (
        <div className="admin-sensors-modal">
          <form
            className="admin-sensors-modal__dialog"
            onSubmit={handleCreateSubmit}
          >
            <header>
              <h2>Добавить датчик</h2>
              <button type="button" onClick={() => setIsCreateOpen(false)}>
                Закрыть
              </button>
            </header>

            <div className="admin-sensors-form">
              <label>
                MAC адрес
                <input
                  name="address"
                  value={createForm.address}
                  onChange={handleCreateChange}
                />
              </label>

              <label>
                ID
                <input
                  name="id"
                  value={createForm.id}
                  onChange={handleCreateChange}
                />
              </label>

              <label>
                №
                <input
                  name="num"
                  value={createForm.num}
                  onChange={handleCreateChange}
                />
              </label>

              <label>
                Название
                <input
                  name="name"
                  value={createForm.name}
                  onChange={handleCreateChange}
                />
              </label>

              <label>
                Производитель
                <input
                  name="manufacturer"
                  value={createForm.manufacturer}
                  onChange={handleCreateChange}
                />
              </label>

              <label>
                Версия ПО
                <input
                  name="firmware"
                  value={createForm.firmware}
                  onChange={handleCreateChange}
                />
              </label>

              <label>
                Дата производства
                <input
                  type="date"
                  name="date_made"
                  value={createForm.date_made}
                  onChange={handleCreateChange}
                />
              </label>

              <label>
                Дата продажи
                <input
                  type="date"
                  name="date_distrib"
                  value={createForm.date_distrib}
                  onChange={handleCreateChange}
                />
              </label>
            </div>

            <footer>
              <button type="button" onClick={() => setIsCreateOpen(false)}>
                Отмена
              </button>
              <button type="submit" disabled={isCreating}>
                {isCreating ? 'Добавление...' : 'Добавить'}
              </button>
            </footer>
          </form>
        </div>
      )}

      {(selectedSensor || isDetailLoading || detailError) && (
        <div className="admin-sensors-modal">
          <div className="admin-sensors-modal__dialog admin-sensors-modal__dialog--wide">
            <header>
              <h2>Датчик {selectedSensor ? `#${selectedSensor.id}` : ''}</h2>
              <button type="button" onClick={closeDetail}>
                Закрыть
              </button>
            </header>

            {detailError && (
              <div className="admin-sensors-page__error">{detailError}</div>
            )}

            {isDetailLoading ? (
              <div className="admin-sensors-table__empty">Загрузка...</div>
            ) : selectedSensor ? (
              <>
                <nav className="admin-sensors-tabs">
                  {tabs.map((tab) => (
                    <button
                      type="button"
                      key={tab.id}
                      className={activeTab === tab.id ? 'is-active' : ''}
                      onClick={() => handleTabChange(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>

                {activeTab === 'overview' && (
                  <div className="admin-sensors-detail-grid">
                    <div>
                      <span>ID</span>
                      <strong>{formatValue(selectedSensor.id)}</strong>
                    </div>
                    <div>
                      <span>MAC адрес</span>
                      <strong>{formatValue(selectedSensor.address)}</strong>
                    </div>
                    <div>
                      <span>Название</span>
                      <strong>{formatValue(selectedSensor.name)}</strong>
                    </div>
                    <div>
                      <span>№</span>
                      <strong>{formatValue(selectedSensor.num)}</strong>
                    </div>
                    <div>
                      <span>Производитель</span>
                      <strong>
                        {formatValue(selectedSensor.manufacturer)}
                      </strong>
                    </div>
                    <div>
                      <span>Версия ПО</span>
                      <strong>{formatValue(selectedSensor.firmware)}</strong>
                    </div>
                    <div>
                      <span>Произведен</span>
                      <strong>{formatDate(selectedSensor.made)}</strong>
                    </div>
                    <div>
                      <span>Продан</span>
                      <strong>{formatDate(selectedSensor.distrib)}</strong>
                    </div>
                  </div>
                )}

                {activeTab === 'options' && (
                  <form
                    className="admin-sensors-form"
                    onSubmit={handleOptionsSubmit}
                  >
                    <label>
                      №
                      <input
                        name="num"
                        value={optionsForm.num}
                        onChange={handleOptionsChange}
                      />
                    </label>
                    <label>
                      Название
                      <input
                        name="name"
                        value={optionsForm.name}
                        onChange={handleOptionsChange}
                      />
                    </label>
                    <label>
                      Производитель
                      <input
                        name="manufacturer"
                        value={optionsForm.manufacturer}
                        onChange={handleOptionsChange}
                      />
                    </label>
                    <label>
                      Версия ПО
                      <input
                        name="firmware"
                        value={optionsForm.firmware}
                        onChange={handleOptionsChange}
                      />
                    </label>

                    <div className="admin-sensors-form__actions">
                      <button type="submit" disabled={isOptionsSaving}>
                        {isOptionsSaving ? 'Сохранение...' : 'Сохранить'}
                      </button>
                    </div>
                  </form>
                )}

                {activeTab === 'parameters' && (
                  <div className="admin-sensors-simple-table">
                    {parametersError && (
                      <div className="admin-sensors-page__error">
                        {parametersError}
                      </div>
                    )}
                    {isParametersLoading ? (
                      <div className="admin-sensors-table__empty">
                        Загрузка параметров...
                      </div>
                    ) : parameters.length ? (
                      parameters.map((item, index) => (
                        <div key={item.id ?? index}>
                          <span>
                            {formatValue(
                              item.name ?? item.parameter ?? item.type,
                            )}
                          </span>
                          <strong>
                            {formatValue(item.value ?? item.current)}
                          </strong>
                        </div>
                      ))
                    ) : (
                      <div className="admin-sensors-table__empty">
                        Параметры не найдены
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'events' && (
                  <div className="admin-sensors-simple-table">
                    {eventsError && (
                      <div className="admin-sensors-page__error">
                        {eventsError}
                      </div>
                    )}
                    {isEventsLoading ? (
                      <div className="admin-sensors-table__empty">
                        Загрузка событий...
                      </div>
                    ) : events.length ? (
                      events.map((event, index) => (
                        <div key={event.id ?? index}>
                          <span>{formatDateTime(event.date)}</span>
                          <strong>
                            {formatValue(event.type ?? event.message)}
                          </strong>
                        </div>
                      ))
                    ) : (
                      <div className="admin-sensors-table__empty">
                        События не найдены
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'paired' && (
                  <div className="admin-sensors-simple-table">
                    {pairedError && (
                      <div className="admin-sensors-page__error">
                        {pairedError}
                      </div>
                    )}
                    {isPairedLoading ? (
                      <div className="admin-sensors-table__empty">
                        Загрузка сопряжения...
                      </div>
                    ) : pairedEquipment.length ? (
                      pairedEquipment.map((item, index) => (
                        <div key={item.id ?? index}>
                          <span>{formatValue(item.name ?? item.uid)}</span>
                          <strong>
                            {formatValue(item.model_name ?? item.id)}
                          </strong>
                        </div>
                      ))
                    ) : (
                      <div className="admin-sensors-table__empty">
                        Сопряжение не найдено
                      </div>
                    )}
                  </div>
                )}
              </>
            ) : null}
          </div>
        </div>
      )}
    </section>
  )
}
