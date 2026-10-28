import { useTranslation } from '../../../shared/lib/localization'
import { isSensorPaired } from '../model/sensorForms'
import {
  ownedOptions,
  formatValue,
  getAdminSensorsErrorText,
} from './sensorPresentation'

const CREATE_FIELDS = [
  ['address', 'adminSensors.fields.address'],
  ['id', null],
  ['num', 'adminSensors.fields.number'],
  ['name', 'adminSensors.fields.name'],
  ['manufacturer', 'adminSensors.fields.manufacturer'],
  ['firmware', 'adminSensors.fields.firmware'],
  ['date_made', 'adminSensors.fields.manufactureDate', 'date'],
  ['date_distrib', 'adminSensors.fields.saleDate', 'date'],
]

export default function AdminSensorsView({ viewModel, onOpenSensor }) {
  const { t } = useTranslation()

  const {
    filteredItems,
    search,
    owned,
    isLoading,
    busyId,
    loadError,
    actionError,
    isCreateOpen,
    createForm,
    isCreating,
    changeSearch,
    changeOwned,
    openCreate,
    closeCreate,
    changeCreateField,
    createSensor,
    removeSensor,
  } = viewModel

  const loadErrorText = getAdminSensorsErrorText(loadError, t, 'load')

  const actionErrorText = getAdminSensorsErrorText(actionError, t)

  function handleCreateChange(event) {
    const { name, value } = event.target
    changeCreateField(name, value)
  }

  function handleCreateSubmit(event) {
    event.preventDefault()
    createSensor()
  }

  function handleRemove(sensor) {
    const confirmed = window.confirm(
      t('adminSensors.actions.confirmRemove', {
        id: sensor.id,
      }),
    )

    if (confirmed) {
      removeSensor(sensor)
    }
  }

  return (
    <section className="admin-sensors-page">
      <header className="admin-sensors-page__header">
        <div className="admin-sensors-page__title-row">
          <h1>{t('adminSensors.title')}</h1>

          <button type="button" onClick={openCreate}>
            {t('adminSensors.actions.addSensor')}
          </button>
        </div>

        <p>{t('adminSensors.description')}</p>
      </header>

      <div className="admin-sensors-page__filters">
        <input
          value={search}
          onChange={(event) => changeSearch(event.target.value)}
          placeholder={t('adminSensors.searchPlaceholder')}
          aria-label={t('adminSensors.searchPlaceholder')}
        />

        <select
          value={owned}
          onChange={(event) => changeOwned(event.target.value)}
          aria-label={t('adminSensors.fields.pairing')}
        >
          {ownedOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {t(option.labelKey)}
            </option>
          ))}
        </select>
      </div>

      {actionErrorText && !isCreateOpen && (
        <div className="admin-sensors-page__error" role="alert">
          {actionErrorText}
        </div>
      )}

      {loadErrorText && (
        <div className="admin-sensors-page__error" role="alert">
          {loadErrorText}
        </div>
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
          <span />
        </div>

        {isLoading ? (
          <div className="admin-sensors-table__empty" role="status">
            {t('adminSensors.states.listLoading')}
          </div>
        ) : loadError ? null : filteredItems.length ? (
          filteredItems.map((sensor) => (
            <div
              className="admin-sensors-table__row"
              key={sensor.id}
              onClick={() => onOpenSensor(sensor)}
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
                  disabled={busyId !== null}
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
            aria-busy={isCreating}
            onSubmit={handleCreateSubmit}
          >
            <header>
              <h2>{t('adminSensors.actions.addSensor')}</h2>

              <button type="button" disabled={isCreating} onClick={closeCreate}>
                {t('common.actions.close')}
              </button>
            </header>

            {actionErrorText && (
              <div className="admin-sensors-page__error" role="alert">
                {actionErrorText}
              </div>
            )}

            <div className="admin-sensors-form">
              {CREATE_FIELDS.map(([name, labelKey, type = 'text']) => (
                <label key={name}>
                  {labelKey ? t(labelKey) : 'ID'}

                  <input
                    type={type}
                    name={name}
                    value={createForm[name]}
                    disabled={isCreating}
                    onChange={handleCreateChange}
                  />
                </label>
              ))}
            </div>

            <footer>
              <button type="button" disabled={isCreating} onClick={closeCreate}>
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
    </section>
  )
}
