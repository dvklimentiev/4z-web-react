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
import { useTranslation } from '../shared/lib/localization'

const ownedOptions = [
  { value: 'all', labelKey: 'adminSensors.filters.all' },
  { value: 'owned', labelKey: 'adminSensors.filters.paired' },
  { value: 'unowned', labelKey: 'adminSensors.filters.unpaired' },
]

const tabs = [
  { id: 'overview', labelKey: 'adminSensors.tabs.overview' },
  { id: 'options', labelKey: 'adminSensors.tabs.options' },
  { id: 'parameters', labelKey: 'adminSensors.tabs.parameters' },
  { id: 'events', labelKey: 'adminSensors.tabs.events' },
  { id: 'paired', labelKey: 'adminSensors.tabs.paired' },
]

function formatValue(value) {
  if (value === null || value === undefined || value === '') return '-'
  return String(value)
}

function formatDate(value, intlLocale) {
  if (!value) return '-'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat(intlLocale).format(date)
}

function formatDateTime(value, intlLocale) {
  if (!value) return '-'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat(intlLocale, {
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

const ADMIN_SENSORS_ERROR_KEYS = {
  action: 'adminSensors.errors.action',
  load: 'adminSensors.errors.load',
  detailLoad: 'adminSensors.errors.detailLoad',
  check: 'adminSensors.errors.check',
  create: 'adminSensors.errors.create',
  save: 'adminSensors.errors.save',
  remove: 'adminSensors.errors.remove',
  parametersLoad: 'adminSensors.errors.parametersLoad',
  eventsLoad: 'adminSensors.errors.eventsLoad',
  pairedLoad: 'adminSensors.errors.pairedLoad',
  addressRequired: 'adminSensors.validation.addressRequired',
}

function getAdminSensorsErrorText(error, t, fallbackCode = 'action') {
  if (!error) {
    return ''
  }

  return (
    error.message ||
    t(
      ADMIN_SENSORS_ERROR_KEYS[error.code] ||
        ADMIN_SENSORS_ERROR_KEYS[fallbackCode] ||
        ADMIN_SENSORS_ERROR_KEYS.action,
    )
  )
}

export default function AdminSensorsPage() {
  const { t, intlLocale } = useTranslation()
  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [owned, setOwned] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [busyId, setBusyId] = useState(null)

  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [createForm, setCreateForm] = useState(() => createSensorForm())
  const [isCreating, setIsCreating] = useState(false)

  const [selectedSensor, setSelectedSensor] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [isDetailLoading, setIsDetailLoading] = useState(false)

  const [optionsForm, setOptionsForm] = useState(() => createOptionsForm())
  const [isOptionsSaving, setIsOptionsSaving] = useState(false)

  const [parameters, setParameters] = useState([])
  const [isParametersLoading, setIsParametersLoading] = useState(false)

  const [events, setEvents] = useState([])
  const [isEventsLoading, setIsEventsLoading] = useState(false)

  const [pairedEquipment, setPairedEquipment] = useState([])
  const [isPairedLoading, setIsPairedLoading] = useState(false)

  const [loadError, setLoadError] = useState(null)
  const [actionError, setActionError] = useState(null)
  const [detailError, setDetailError] = useState(null)
  const [parametersError, setParametersError] = useState(null)
  const [eventsError, setEventsError] = useState(null)
  const [pairedError, setPairedError] = useState(null)

  const loadErrorText = getAdminSensorsErrorText(loadError, t, 'load')

  const actionErrorText = getAdminSensorsErrorText(actionError, t)

  const detailErrorText = getAdminSensorsErrorText(detailError, t, 'detailLoad')

  const parametersErrorText = getAdminSensorsErrorText(
    parametersError,
    t,
    'parametersLoad',
  )

  const eventsErrorText = getAdminSensorsErrorText(eventsError, t, 'eventsLoad')

  const pairedErrorText = getAdminSensorsErrorText(pairedError, t, 'pairedLoad')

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
      setLoadError(null)

      try {
        const data = await findAdminSensors(nextFilters)
        setItems(data)
      } catch (error) {
        setLoadError(error)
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
      setActionError({
        code: 'addressRequired',
        message: '',
      })
      return
    }

    setIsCreating(true)
    setActionError(null)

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
      setActionError(error)
    } finally {
      setIsCreating(false)
    }
  }

  async function openSensorDetail(sensor) {
    setSelectedSensor(null)
    setActiveTab('overview')
    setDetailError(null)
    setIsDetailLoading(true)

    try {
      const detail = await getAdminSensor(sensor.id)
      setSelectedSensor(detail)
      setOptionsForm(createOptionsForm(detail))
    } catch (error) {
      setDetailError(error)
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
    setDetailError(null)

    try {
      await updateAdminSensorOptions(selectedSensor.id, optionsForm)

      const detail = await getAdminSensor(selectedSensor.id)
      setSelectedSensor(detail)
      setOptionsForm(createOptionsForm(detail))
      await loadSensors(filters)
    } catch (error) {
      setDetailError(error)
    } finally {
      setIsOptionsSaving(false)
    }
  }

  async function loadParameters(sensor = selectedSensor) {
    if (!sensor?.id) return

    setIsParametersLoading(true)
    setParametersError(null)

    try {
      const data = await fetchAdminSensorParameters(sensor.id)
      setParameters(data)
    } catch (error) {
      setParametersError(error)
    } finally {
      setIsParametersLoading(false)
    }
  }

  async function loadEvents(sensor = selectedSensor) {
    if (!sensor?.id) return

    setIsEventsLoading(true)
    setEventsError(null)

    try {
      const data = await fetchAdminSensorEvents(sensor.id)
      setEvents(data)
    } catch (error) {
      setEventsError(error)
    } finally {
      setIsEventsLoading(false)
    }
  }

  async function loadPaired(sensor = selectedSensor) {
    if (!sensor?.id) return

    setIsPairedLoading(true)
    setPairedError(null)

    try {
      const data = await fetchAdminSensorPairedEquipment(sensor)
      setPairedEquipment(data)
    } catch (error) {
      setPairedError(error)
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
    if (
      !window.confirm(
        t('adminSensors.actions.confirmRemove', {
          id: sensor.id,
        }),
      )
    ) {
      return
    }

    setBusyId(sensor.id)
    setActionError(null)

    try {
      await removeAdminSensor(sensor.id)
      setItems((current) => current.filter((item) => item.id !== sensor.id))
    } catch (error) {
      setActionError(error)
    } finally {
      setBusyId(null)
    }
  }

  return (
    <section className="admin-sensors-page">
      <header className="admin-sensors-page__header">
        <div>
          <h1>{t('adminSensors.title')}</h1>
          <p>{t('adminSensors.description')}</p>
        </div>

        <button type="button" onClick={() => setIsCreateOpen(true)}>
          {t('adminSensors.actions.addSensor')}
        </button>
      </header>

      <div className="admin-sensors-page__filters">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={t('adminSensors.searchPlaceholder')}
        />

        <select
          value={owned}
          onChange={(event) => setOwned(event.target.value)}
        >
          {ownedOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {t(option.labelKey)}
            </option>
          ))}
        </select>
      </div>

      {actionErrorText && (
        <div className="admin-sensors-page__error">{actionErrorText}</div>
      )}
      {loadErrorText && (
        <div className="admin-sensors-page__error">{loadErrorText}</div>
      )}

      <div className="admin-sensors-table">
        <div className="admin-sensors-table__head">
          <span>ID</span>
          <span>{t('adminSensors.fields.address')}</span>
          <span>{t('adminSensors.fields.name')}</span>
          <span>{t('adminSensors.fields.number')}</span>
          <span>{t('adminSensors.fields.manufacturer')}</span>
          <span>{t('adminSensors.fields.firmware')}</span>
          <span>{t('adminSensors.fields.pairing')}</span>
          <span></span>
        </div>

        {isLoading ? (
          <div className="admin-sensors-table__empty">
            {t('adminSensors.states.listLoading')}
          </div>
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
              <span>
                {isSensorPaired(sensor)
                  ? t('adminSensors.status.paired')
                  : t('adminSensors.status.unpaired')}
              </span>
              <span>
                <button
                  type="button"
                  disabled={busyId === sensor.id}
                  onClick={(event) => {
                    event.stopPropagation()
                    handleRemove(sensor)
                  }}
                >
                  {t('adminSensors.actions.remove')}
                </button>
              </span>
            </div>
          ))
        ) : (
          <div className="admin-sensors-table__empty">
            {t('adminSensors.states.listEmpty')}
          </div>
        )}
      </div>

      {isCreateOpen && (
        <div className="admin-sensors-modal">
          <form
            className="admin-sensors-modal__dialog"
            onSubmit={handleCreateSubmit}
          >
            <header>
              <h2>{t('adminSensors.actions.addSensor')}</h2>
              <button type="button" onClick={() => setIsCreateOpen(false)}>
                {t('common.actions.close')}
              </button>
            </header>

            <div className="admin-sensors-form">
              <label>
                {t('adminSensors.fields.address')}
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
                {t('adminSensors.fields.number')}
                <input
                  name="num"
                  value={createForm.num}
                  onChange={handleCreateChange}
                />
              </label>

              <label>
                {t('adminSensors.fields.name')}
                <input
                  name="name"
                  value={createForm.name}
                  onChange={handleCreateChange}
                />
              </label>

              <label>
                {t('adminSensors.fields.manufacturer')}
                <input
                  name="manufacturer"
                  value={createForm.manufacturer}
                  onChange={handleCreateChange}
                />
              </label>

              <label>
                {t('adminSensors.fields.firmware')}
                <input
                  name="firmware"
                  value={createForm.firmware}
                  onChange={handleCreateChange}
                />
              </label>

              <label>
                {t('adminSensors.fields.manufactureDate')}
                <input
                  type="date"
                  name="date_made"
                  value={createForm.date_made}
                  onChange={handleCreateChange}
                />
              </label>

              <label>
                {t('adminSensors.fields.saleDate')}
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
                {t('common.actions.cancel')}
              </button>
              <button type="submit" disabled={isCreating}>
                {isCreating
                  ? t('adminSensors.actions.adding')
                  : t('adminSensors.actions.add')}
              </button>
            </footer>
          </form>
        </div>
      )}

      {(selectedSensor || isDetailLoading || detailError) && (
        <div className="admin-sensors-modal">
          <div className="admin-sensors-modal__dialog admin-sensors-modal__dialog--wide">
            <header>
              <h2>
                {selectedSensor
                  ? t('adminSensors.sensorWithId', {
                      id: selectedSensor.id,
                    })
                  : t('adminSensors.sensor')}
              </h2>
              <button type="button" onClick={closeDetail}>
                {t('common.actions.close')}
              </button>
            </header>

            {detailErrorText && (
              <div className="admin-sensors-page__error">{detailErrorText}</div>
            )}

            {isDetailLoading ? (
              <div className="admin-sensors-table__empty">
                {t('adminSensors.states.detailLoading')}
              </div>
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
                      {t(tab.labelKey)}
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
                      <span>{t('adminSensors.fields.address')}</span>
                      <strong>{formatValue(selectedSensor.address)}</strong>
                    </div>
                    <div>
                      <span>{t('adminSensors.fields.name')}</span>
                      <strong>{formatValue(selectedSensor.name)}</strong>
                    </div>
                    <div>
                      <span>{t('adminSensors.fields.number')}</span>
                      <strong>{formatValue(selectedSensor.num)}</strong>
                    </div>
                    <div>
                      <span>{t('adminSensors.fields.manufacturer')}</span>
                      <strong>
                        {formatValue(selectedSensor.manufacturer)}
                      </strong>
                    </div>
                    <div>
                      <span>{t('adminSensors.fields.firmware')}</span>
                      <strong>{formatValue(selectedSensor.firmware)}</strong>
                    </div>
                    <div>
                      <span>{t('adminSensors.fields.manufactured')}</span>
                      <strong>
                        {formatDate(selectedSensor.made, intlLocale)}
                      </strong>
                    </div>
                    <div>
                      <span>{t('adminSensors.fields.sold')}</span>
                      <strong>
                        {formatDate(selectedSensor.distrib, intlLocale)}
                      </strong>
                    </div>
                  </div>
                )}

                {activeTab === 'options' && (
                  <form
                    className="admin-sensors-form"
                    onSubmit={handleOptionsSubmit}
                  >
                    <label>
                      {t('adminSensors.fields.number')}
                      <input
                        name="num"
                        value={optionsForm.num}
                        onChange={handleOptionsChange}
                      />
                    </label>
                    <label>
                      {t('adminSensors.fields.name')}
                      <input
                        name="name"
                        value={optionsForm.name}
                        onChange={handleOptionsChange}
                      />
                    </label>
                    <label>
                      {t('adminSensors.fields.manufacturer')}
                      <input
                        name="manufacturer"
                        value={optionsForm.manufacturer}
                        onChange={handleOptionsChange}
                      />
                    </label>
                    <label>
                      {t('adminSensors.fields.firmware')}
                      <input
                        name="firmware"
                        value={optionsForm.firmware}
                        onChange={handleOptionsChange}
                      />
                    </label>

                    <div className="admin-sensors-form__actions">
                      <button type="submit" disabled={isOptionsSaving}>
                        {isOptionsSaving
                          ? t('common.status.saving')
                          : t('common.actions.save')}
                      </button>
                    </div>
                  </form>
                )}

                {activeTab === 'parameters' && (
                  <div className="admin-sensors-simple-table">
                    {parametersErrorText && (
                      <div className="admin-sensors-page__error">
                        {parametersErrorText}
                      </div>
                    )}
                    {isParametersLoading ? (
                      <div className="admin-sensors-table__empty">
                        {t('adminSensors.states.parametersLoading')}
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
                        {t('adminSensors.states.parametersEmpty')}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'events' && (
                  <div className="admin-sensors-simple-table">
                    {eventsErrorText && (
                      <div className="admin-sensors-page__error">
                        {eventsErrorText}
                      </div>
                    )}
                    {isEventsLoading ? (
                      <div className="admin-sensors-table__empty">
                        {t('adminSensors.states.eventsLoading')}
                      </div>
                    ) : events.length ? (
                      events.map((event, index) => (
                        <div key={event.id ?? index}>
                          <span>{formatDateTime(event.date, intlLocale)}</span>
                          <strong>
                            {formatValue(event.type ?? event.message)}
                          </strong>
                        </div>
                      ))
                    ) : (
                      <div className="admin-sensors-table__empty">
                        {t('adminSensors.states.eventsEmpty')}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'paired' && (
                  <div className="admin-sensors-simple-table">
                    {pairedErrorText && (
                      <div className="admin-sensors-page__error">
                        {pairedErrorText}
                      </div>
                    )}
                    {isPairedLoading ? (
                      <div className="admin-sensors-table__empty">
                        {t('adminSensors.states.pairedLoading')}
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
                        {t('adminSensors.states.pairedEmpty')}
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
