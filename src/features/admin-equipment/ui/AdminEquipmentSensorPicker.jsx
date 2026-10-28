import { useId } from 'react'
import { useTranslation } from '../../../shared/lib/localization'
import { getSensorId } from '../model/equipmentHelpers'
import {
  formatSensorName,
  getAdminEquipmentErrorText,
} from './equipmentPresentation'

export default function AdminEquipmentSensorPicker({ viewModel }) {
  const { t } = useTranslation()
  const titleId = useId()

  const {
    isSensorPickerOpen,
    sensorPickerSearch,
    selectedSensorIds,
    filteredAvailableSensors,
    pairedError,
    isPairedLoading,
    isSensorsLoading,
    isPairedSaving,
    canOpenSensorPicker,
    closeSensorPicker,
    changeSensorPickerSearch,
    togglePickerSensor,
    addSelectedSensors,
  } = viewModel

  const isLoading = isPairedLoading || isSensorsLoading

  const errorText = getAdminEquipmentErrorText(
    pairedError,
    'adminEquipmentPairingSave',
    t,
  )

  if (!isSensorPickerOpen) return null

  return (
    <div className="admin-equipment-picker-modal">
      <div
        className="admin-equipment-picker-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-busy={isLoading || isPairedSaving}
      >
        <div className="admin-equipment-picker-modal__header">
          <div>
            <h3 id={titleId}>{t('adminEquipment.pairing.picker.title')}</h3>
            <p>
              {t('adminEquipment.picker.selected', {
                count: selectedSensorIds.length,
              })}
            </p>
          </div>

          <button
            type="button"
            onClick={closeSensorPicker}
            disabled={isPairedSaving}
          >
            {t('common.actions.close')}
          </button>
        </div>

        {errorText && (
          <div className="admin-equipment-page__error" role="alert">
            {errorText}
          </div>
        )}

        <input
          className="admin-equipment-picker-modal__search"
          value={sensorPickerSearch}
          onChange={(event) => changeSensorPickerSearch(event.target.value)}
          placeholder={t('adminEquipment.pairing.picker.searchPlaceholder')}
          aria-label={t('adminEquipment.pairing.picker.searchPlaceholder')}
          disabled={isLoading || isPairedSaving}
        />

        <div className="admin-equipment-picker-modal__list">
          {isLoading ? (
            <div className="admin-equipment-table__empty" role="status">
              {t('adminEquipment.pairing.picker.loading')}
            </div>
          ) : filteredAvailableSensors.length ? (
            filteredAvailableSensors.map((sensor) => {
              const sensorId = getSensorId(sensor)
              const isSelected = selectedSensorIds.includes(String(sensorId))

              return (
                <label
                  className="admin-equipment-picker-modal__item"
                  key={sensorId}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => togglePickerSensor(sensorId)}
                    disabled={isPairedSaving}
                  />

                  <span>
                    <strong>{formatSensorName(sensor, t)}</strong>
                    <small>
                      {[sensor.address, sensor.manufacturer, sensor.firmware]
                        .filter(Boolean)
                        .join(' / ') || '-'}
                    </small>
                  </span>
                </label>
              )
            })
          ) : !errorText ? (
            <div className="admin-equipment-table__empty">
              {t('adminEquipment.pairing.picker.empty')}
            </div>
          ) : null}
        </div>

        <div className="admin-equipment-picker-modal__actions">
          <button
            type="button"
            onClick={closeSensorPicker}
            disabled={isPairedSaving}
          >
            {t('common.actions.cancel')}
          </button>

          <button
            type="button"
            disabled={
              !canOpenSensorPicker ||
              !selectedSensorIds.length ||
              isLoading ||
              isPairedSaving
            }
            onClick={addSelectedSensors}
          >
            {isPairedSaving
              ? t('adminEquipment.picker.adding')
              : t('common.actions.add')}
          </button>
        </div>
      </div>
    </div>
  )
}
