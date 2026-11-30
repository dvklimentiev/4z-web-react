import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import strokeBackIcon from '../../../../../assets/global/back.svg'
import EquipmentDetailManager from '../model/EquipmentDetailManager'
import EquipmentDetailPresenter from '../presenter/EquipmentDetailPresenter'
import MalfunctionPanel from '../../../../malfunctions/components/panel/ui/MalfunctionPanel'
import MaintenanceList from '../../../../maintenance/components/list/ui/MaintenanceList'
import { CamerasPanel } from '../../../../cameras'
import { useTranslation } from '../../../../../shared/lib/localization'
import parametersWarningIcon from '../../../../../assets/equipments/pareametrsWarning.svg'
import parametersNormalIcon from '../../../../../assets/equipments/parametrsNormal.svg'
import parametersAlarmIcon from '../../../../../assets/equipments/ParametrsAlarm.svg'

const PARAMETER_STATUSES = {
  normal: {
    icon: parametersNormalIcon,
    label: 'Норма',
  },
  warning: {
    icon: parametersWarningIcon,
    label: 'Нет показания',
  },
  alarm: {
    icon: parametersAlarmIcon,
    label: 'Авария',
  },
}

export default function EquipmentDetail({
  data,
  type,
  unitId,
  unitName,
  initialTab = null,
  initialMalfunctionId = null,
  isAdmin,
  equipmentsManager,
  onClose,
}) {
  const { t } = useTranslation()
  const [parametersView, setParametersView] = useState('cards')
  const manager = useMemo(() => new EquipmentDetailManager(), [])

  const presenter = useMemo(
    () =>
      new EquipmentDetailPresenter({
        manager,
        type,
        data,
        equipmentsManager,
      }),
    [manager, equipmentsManager, type, data],
  )

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  useEffect(() => {
    if (!initialTab) {
      return
    }

    const tabExists = presenter.getTabs().some((tab) => tab.id === initialTab)

    if (tabExists) {
      presenter.changeTab(initialTab)
    }
  }, [presenter, initialTab])

  const tabs = presenter.getTabs()
  const rows = presenter.getRows(state.activeTab)

  const isCamerasTab = type === 'equipment' && state.activeTab === 'cameras'

  const isParametersTab = type === 'sensor' && state.activeTab === 'parameters'
  const isMalfunctionsTab =
    type === 'sensor' && state.activeTab === 'malfunctions'

  const isMaintenanceTab =
    type === 'sensor' && state.activeTab === 'maintenance'

  if (isMaintenanceTab) {
    console.log('[maintenance scope]', {
      unitId,
      sensorId: data.id,
      equipmentId: data.equipmentId,
    })
  }

  return (
    <article className="equipment-detail">
      <header className="equipment-detail__header">
        <button
          className="equipment-detail__back"
          type="button"
          onClick={onClose}
          aria-label={t('equipment.detail.back')}
        >
          <img src={strokeBackIcon} alt="" />
        </button>

        <h2>{data.name || t('equipment.sidebar.untitled')}</h2>
      </header>

      <nav className="equipment-detail__tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={
              state.activeTab === tab.id
                ? 'equipment-detail__tab equipment-detail__tab--active'
                : 'equipment-detail__tab'
            }
            type="button"
            onClick={() => presenter.changeTab(tab.id)}
          >
            {t(tab.labelKey)}
          </button>
        ))}
      </nav>

      <div key={state.activeTab} className="equipment-detail__content">
        {isCamerasTab ? (
          <CamerasPanel
            key={`${unitId}:${data.id}`}
            equipmentId={data.id}
            equipmentUid={data.uid}
            unitId={unitId}
          />
        ) : isMalfunctionsTab ? (
          <MalfunctionPanel
            unitId={unitId}
            unitName={unitName}
            equipmentId={data.id}
            equipmentName={data.name}
            initialMalfunctionId={initialMalfunctionId}
            isAdmin={isAdmin}
          />
        ) : isMaintenanceTab ? (
          <MaintenanceList
            key={`${unitId}:${data.id}:${data.equipmentId}`}
            unitId={unitId}
            equipmentId={data.equipmentId}
            isAdmin={isAdmin}
          />
        ) : isParametersTab ? (
          <ParametersTab
            parameters={state.parameters}
            isLoading={state.isParametersLoading}
            error={state.parametersError}
            viewMode={parametersView}
            onViewModeChange={setParametersView}
          />
        ) : rows.length > 0 ? (
          <PropertyList rows={rows} />
        ) : (
          <p className="equipment-detail__placeholder">
            {t(presenter.getPlaceholder(state.activeTab))}
          </p>
        )}
      </div>
    </article>
  )
}

function ParametersTab({
  parameters,
  isLoading,
  error,
  viewMode,
  onViewModeChange,
}) {
  const { t } = useTranslation()

  const validParameters = Array.isArray(parameters)
    ? parameters.filter((item) => item && typeof item === 'object')
    : []

  function formatParameterValue(value) {
    if (value === null || value === undefined || value === '') {
      return '—'
    }

    return String(value)
  }

  function getParameterStatus(item) {
    const value = item?.value ?? item?.currentValue
    const rawStatus = String(item?.status ?? item?.state ?? '').toLowerCase()

    if (['alarm', 'error', 'critical'].includes(rawStatus)) {
      return PARAMETER_STATUSES.alarm
    }

    if (['warning', 'warn'].includes(rawStatus)) {
      return PARAMETER_STATUSES.warning
    }

    if (rawStatus === 'normal') {
      return PARAMETER_STATUSES.normal
    }

    return value === null || value === undefined || value === ''
      ? PARAMETER_STATUSES.warning
      : PARAMETER_STATUSES.normal
  }

  if (isLoading) {
    return (
      <p className="equipment-detail__placeholder">
        {t('equipment.detail.parameters.loading')}
      </p>
    )
  }

  if (error) {
    return (
      <p className="equipment-detail__placeholder">
        {error.message || t('equipment.errors.parametersLoad')}
      </p>
    )
  }

  if (!validParameters.length) {
    return (
      <p className="equipment-detail__placeholder">
        {t('equipment.detail.placeholders.parameters')}
      </p>
    )
  }

  return (
    <>
      <div
        className="equipment-parameters__view-switch"
        role="group"
        aria-label={t('equipment.detail.parameters.viewLabel')}
      >
        {['list', 'cards'].map((mode) => (
          <button
            key={mode}
            type="button"
            aria-pressed={viewMode === mode}
            onClick={() => onViewModeChange(mode)}
          >
            {t(`equipment.detail.parameters.${mode}`)}
          </button>
        ))}
      </div>

      <div
        className={`equipment-parameters equipment-parameters--${viewMode}`}
        role="list"
      >
        {validParameters.map((item, index) => (
          <article
            className="equipment-parameters__card"
            key={item.parameterId ?? item.id ?? index}
            role="listitem"
          >
            <div className="equipment-parameters__card-top">
              <h3>{formatParameterValue(item.parameter)}</h3>
            </div>

            <dl className="equipment-parameters__meta">
              <div>
                <dt>{t('equipment.detail.overview.columns.property')}</dt>
                <dd>{formatParameterValue(item.property)}</dd>
              </div>

              <div>
                <dt>{t('equipment.detail.overview.columns.type')}</dt>
                <dd>{formatParameterValue(item.type)}</dd>
              </div>

              <div>
                <dt>ID</dt>
                <dd>{formatParameterValue(item.parameterId)}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </>
  )
}

function PropertyList({ rows }) {
  const { intlLocale, t } = useTranslation()

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(intlLocale, {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
      }),
    [intlLocale],
  )

  function formatValue(value, format) {
    if (value === null || value === undefined || value === '') {
      return '—'
    }

    if (format === 'date') {
      const date = new Date(value)

      return Number.isNaN(date.getTime())
        ? String(value)
        : dateFormatter.format(date)
    }

    if (typeof value === 'boolean') {
      return t(value ? 'common.boolean.yes' : 'common.boolean.no')
    }

    return String(value)
  }

  return (
    <dl className="equipment-detail__properties">
      {rows.map((row) => (
        <div className="equipment-detail__property" key={row.labelKey}>
          <dt>{t(row.labelKey)}</dt>
          <dd>{formatValue(row.value, row.format)}</dd>
        </div>
      ))}
    </dl>
  )
}
