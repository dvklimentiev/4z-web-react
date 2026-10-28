import { Link } from 'react-router-dom'
import { useTranslation } from '../../../shared/lib/localization'
import {
  tabs,
  formatValue,
  formatDate,
  formatDateTime,
  getAdminSensorsErrorText,
} from './sensorPresentation'

const OVERVIEW_FIELDS = [
  ['id', null],
  ['address', 'adminSensors.fields.address'],
  ['name', 'adminSensors.fields.name'],
  ['num', 'adminSensors.fields.number'],
  ['manufacturer', 'adminSensors.fields.manufacturer'],
  ['firmware', 'adminSensors.fields.firmware'],
  ['made', 'adminSensors.fields.manufactured', 'date'],
  ['distrib', 'adminSensors.fields.sold', 'date'],
]

const OPTIONS_FIELDS = [
  ['num', 'adminSensors.fields.number'],
  ['name', 'adminSensors.fields.name'],
  ['manufacturer', 'adminSensors.fields.manufacturer'],
  ['firmware', 'adminSensors.fields.firmware'],
]

export default function AdminSensorView({ viewModel, sensorId }) {
  const { t, intlLocale } = useTranslation()

  const {
    selectedSensor,
    activeTab,
    isDetailLoading,
    detailError,
    optionsForm,
    isOptionsSaving,
    parameters,
    isParametersLoading,
    parametersError,
    events,
    isEventsLoading,
    eventsError,
    pairedEquipment,
    isPairedLoading,
    pairedError,
    changeTab,
    changeOptionsField,
    saveOptions,
  } = viewModel

  const sensorTitle = t('adminSensors.sensorWithId', {
    id: sensorId,
  })

  const detailErrorText = getAdminSensorsErrorText(detailError, t, 'detailLoad')

  const dataTabs = {
    parameters: {
      items: parameters,
      isLoading: isParametersLoading,
      error: parametersError,
      errorCode: 'parametersLoad',
      loadingKey: 'adminSensors.states.parametersLoading',
      emptyKey: 'adminSensors.states.parametersEmpty',
      getLabel: (item) => item.name ?? item.parameter ?? item.type,
      getValue: (item) => item.value ?? item.current,
    },

    events: {
      items: events,
      isLoading: isEventsLoading,
      error: eventsError,
      errorCode: 'eventsLoad',
      loadingKey: 'adminSensors.states.eventsLoading',
      emptyKey: 'adminSensors.states.eventsEmpty',
      getLabel: (item) => formatDateTime(item.date, intlLocale),
      getValue: (item) => item.type ?? item.message,
    },

    paired: {
      items: pairedEquipment,
      isLoading: isPairedLoading,
      error: pairedError,
      errorCode: 'pairedLoad',
      loadingKey: 'adminSensors.states.pairedLoading',
      emptyKey: 'adminSensors.states.pairedEmpty',
      getLabel: (item) => item.name ?? item.uid,
      getValue: (item) => item.model_name ?? item.id,
    },
  }

  const dataTab = dataTabs[activeTab]

  function handleOptionsChange(event) {
    const { name, value } = event.target
    changeOptionsField(name, value)
  }

  function handleOptionsSubmit(event) {
    event.preventDefault()
    saveOptions()
  }

  return (
    <section className="admin-sensors-page">
      <nav
        className="admin-sensors-page__breadcrumbs"
        aria-label={t('adminSensors.title')}
      >
        <ol>
          <li>
            <Link to="/admin/sensors">{t('adminSensors.title')}</Link>
          </li>

          <li aria-hidden="true">/</li>

          <li aria-current="page">{sensorTitle}</li>
        </ol>
      </nav>

      <header className="admin-sensors-page__header">
        <h1>{selectedSensor?.name || sensorTitle}</h1>

        {selectedSensor?.address && (
          <p>
            {t('adminSensors.fields.address')}: {selectedSensor.address}
          </p>
        )}
      </header>

      <div
        className="admin-sensors-detail"
        aria-busy={isDetailLoading || isOptionsSaving}
      >
        {detailErrorText && (
          <div className="admin-sensors-page__error" role="alert">
            {detailErrorText}
          </div>
        )}

        {isDetailLoading ? (
          <div className="admin-sensors-table__empty" role="status">
            {t('adminSensors.states.detailLoading')}
          </div>
        ) : selectedSensor ? (
          <>
            <nav
              className="admin-sensors-tabs"
              aria-label={t('adminSensors.sensor')}
            >
              {tabs.map((tab) => (
                <button
                  type="button"
                  key={tab.id}
                  className={activeTab === tab.id ? 'is-active' : ''}
                  aria-pressed={activeTab === tab.id}
                  disabled={isOptionsSaving}
                  onClick={() => changeTab(tab.id)}
                >
                  {t(tab.labelKey)}
                </button>
              ))}
            </nav>

            {activeTab === 'overview' && (
              <div className="admin-sensors-detail-grid">
                {OVERVIEW_FIELDS.map(([name, labelKey, type]) => (
                  <div key={name}>
                    <span>{labelKey ? t(labelKey) : 'ID'}</span>

                    <strong>
                      {type === 'date'
                        ? formatDate(selectedSensor[name], intlLocale)
                        : formatValue(selectedSensor[name])}
                    </strong>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'options' && (
              <form
                className="admin-sensors-form"
                aria-busy={isOptionsSaving}
                onSubmit={handleOptionsSubmit}
              >
                {OPTIONS_FIELDS.map(([name, labelKey]) => (
                  <label key={name}>
                    {t(labelKey)}

                    <input
                      name={name}
                      value={optionsForm[name]}
                      disabled={isOptionsSaving}
                      onChange={handleOptionsChange}
                    />
                  </label>
                ))}

                <div className="admin-sensors-form__actions">
                  <button type="submit" disabled={isOptionsSaving}>
                    {isOptionsSaving
                      ? t('common.status.saving')
                      : t('common.actions.save')}
                  </button>
                </div>
              </form>
            )}

            {dataTab && <SensorDataList {...dataTab} />}
          </>
        ) : null}
      </div>
    </section>
  )
}

function SensorDataList({
  items,
  isLoading,
  error,
  errorCode,
  loadingKey,
  emptyKey,
  getLabel,
  getValue,
}) {
  const { t } = useTranslation()

  const errorText = getAdminSensorsErrorText(error, t, errorCode)

  return (
    <div className="admin-sensors-simple-table">
      {errorText ? (
        <p className="admin-sensors-page__error" role="alert">
          {errorText}
        </p>
      ) : isLoading ? (
        <p className="admin-sensors-table__empty" role="status">
          {t(loadingKey)}
        </p>
      ) : items.length ? (
        items.map((item, index) => (
          <div key={item.id ?? index}>
            <span>{formatValue(getLabel(item))}</span>
            <strong>{formatValue(getValue(item))}</strong>
          </div>
        ))
      ) : (
        <p className="admin-sensors-table__empty">{t(emptyKey)}</p>
      )}
    </div>
  )
}
