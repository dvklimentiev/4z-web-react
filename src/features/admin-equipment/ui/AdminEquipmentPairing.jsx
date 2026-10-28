import { useTranslation } from '../../../shared/lib/localization'
import { getSensorId } from '../model/equipmentHelpers'
import {
  formatSensorName,
  formatValue,
  getAdminEquipmentErrorText,
} from './equipmentPresentation'

export default function AdminEquipmentPairing({ viewModel }) {
  const { t } = useTranslation()

  const {
    pairedSensors,
    pairedError,
    isPairedLoading,
    isPairedSaving,
    isSensorsLoading,
    canOpenSensorPicker,
    openSensorPicker,
    removePairedSensor,
  } = viewModel

  const errorText = getAdminEquipmentErrorText(
    pairedError,
    'adminEquipmentPairingLoad',
    t,
  )

  return (
    <div
      className="admin-equipment-paired"
      aria-busy={isPairedLoading || isPairedSaving}
    >
      <div className="admin-equipment-paired__toolbar">
        <button
          type="button"
          className="admin-equipment-permissions__add"
          disabled={
            !canOpenSensorPicker ||
            isPairedLoading ||
            isPairedSaving ||
            isSensorsLoading
          }
          onClick={openSensorPicker}
        >
          {isSensorsLoading
            ? t('adminEquipment.pairing.states.sensorsLoading')
            : t('adminEquipment.pairing.addSensors')}
        </button>
      </div>

      {errorText && (
        <div className="admin-equipment-page__error" role="alert">
          {errorText}
        </div>
      )}

      {isPairedLoading ? (
        <div className="admin-equipment-table__empty" role="status">
          {t('adminEquipment.pairing.states.loading')}
        </div>
      ) : pairedSensors.length ? (
        <div className="admin-equipment-paired__table">
          <div className="admin-equipment-paired__head">
            <span>{t('adminEquipment.pairing.columns.id')}</span>
            <span>{t('adminEquipment.pairing.columns.macAddress')}</span>
            <span>{t('adminEquipment.pairing.columns.name')}</span>
            <span>{t('adminEquipment.pairing.columns.manufacturer')}</span>
            <span>{t('adminEquipment.pairing.columns.firmware')}</span>
            <span>{t('adminEquipment.columns.actions')}</span>
          </div>

          {pairedSensors.map((sensor) => {
            const sensorId = getSensorId(sensor)

            return (
              <div className="admin-equipment-paired__row" key={sensorId}>
                <span>{formatValue(sensorId)}</span>
                <span>{formatValue(sensor.address)}</span>
                <span>{formatSensorName(sensor, t)}</span>
                <span>{formatValue(sensor.manufacturer)}</span>
                <span>{formatValue(sensor.firmware)}</span>

                <button
                  type="button"
                  disabled={isPairedSaving || !sensorId}
                  onClick={() => removePairedSensor(sensorId)}
                >
                  {t('adminEquipment.pairing.actions.remove')}
                </button>
              </div>
            )
          })}
        </div>
      ) : !errorText ? (
        <div className="admin-equipment-table__empty">
          {t('adminEquipment.pairing.states.empty')}
        </div>
      ) : null}
    </div>
  )
}
