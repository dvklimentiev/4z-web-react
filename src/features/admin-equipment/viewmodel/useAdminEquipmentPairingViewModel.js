import { useEffect, useMemo, useRef, useState } from 'react'
import {
  createAdminEquipmentErrorResult,
  getSensorId,
} from '../model/equipmentHelpers'

const EMPTY_ITEMS = []

export default function useAdminEquipmentPairingViewModel({
  api,
  sensorsApi,
  equipment,
  activeTab,
  tabRevision = 0,
}) {
  const equipmentId = equipment?.id
  const canLoad = Boolean(equipmentId) && activeTab === 'paired'

  const [revision, setRevision] = useState(0)
  const [pickerRevision, setPickerRevision] = useState(0)
  const [pickerOpen, setPickerOpen] = useState(false)

  const [result, setResult] = useState({
    api: null,
    sensorsApi: null,
    key: null,
    pairedSensors: [],
    sensors: [],
    pairedError: null,
    sensorsError: null,
  })

  const [sensorPickerSearch, setSensorPickerSearch] = useState('')
  const [selectedSensorIds, setSelectedSensorIds] = useState([])
  const [isPairedSaving, setIsPairedSaving] = useState(false)
  const [actionError, setActionError] = useState(null)

  const savingRef = useRef(false)

  const requestKey = JSON.stringify([
    equipmentId ?? null,
    tabRevision,
    revision,
    pickerOpen,
    pickerRevision,
  ])

  useEffect(() => {
    if (!canLoad) return

    let active = true

    async function load() {
      const [pairedResult, sensorsResult] = await Promise.allSettled([
        api.fetchAdminEquipmentPaired(equipmentId),
        pickerOpen
          ? sensorsApi.findAdminSensors({ owned: 0, page: 0 })
          : Promise.resolve([]),
      ])

      if (!active) return

      setResult({
        api,
        sensorsApi,
        key: requestKey,
        pairedSensors:
          pairedResult.status === 'fulfilled' ? pairedResult.value : [],
        sensors:
          sensorsResult.status === 'fulfilled' ? sensorsResult.value : [],
        pairedError:
          pairedResult.status === 'rejected' ? pairedResult.reason : null,
        sensorsError:
          sensorsResult.status === 'rejected'
            ? createAdminEquipmentErrorResult(
                'adminEquipmentSensorsLoad',
                sensorsResult.reason?.message || '',
              )
            : null,
      })
    }

    load()

    return () => {
      active = false
    }
  }, [api, sensorsApi, canLoad, equipmentId, pickerOpen, requestKey])

  const isCurrent =
    canLoad &&
    result.api === api &&
    result.sensorsApi === sensorsApi &&
    result.key === requestKey

  const pairedSensors = isCurrent ? result.pairedSensors : EMPTY_ITEMS

  const sensors = isCurrent ? result.sensors : EMPTY_ITEMS

  const isPairedLoading = canLoad && !isCurrent
  const isSensorsLoading = canLoad && pickerOpen && !isCurrent

  const pairedReady = isCurrent && !result.pairedError
  const sensorsReady = pairedReady && !result.sensorsError

  const pairedError =
    actionError ||
    (isCurrent ? result.pairedError || result.sensorsError : null)

  const pairedSensorIds = useMemo(
    () => new Set(pairedSensors.map((sensor) => String(getSensorId(sensor)))),
    [pairedSensors],
  )

  const availableSensors = sensors.filter(
    (sensor) =>
      getSensorId(sensor) != null &&
      !pairedSensorIds.has(String(getSensorId(sensor))),
  )

  const query = sensorPickerSearch.trim().toLowerCase()

  const filteredAvailableSensors = availableSensors.filter(
    (sensor) =>
      !query ||
      [sensor.name, sensor.address, sensor.manufacturer, sensor.firmware].some(
        (value) =>
          String(value ?? '')
            .toLowerCase()
            .includes(query),
      ),
  )

  function resetPicker() {
    setPickerOpen(false)
    setSelectedSensorIds([])
    setSensorPickerSearch('')
  }

  function openSensorPicker() {
    if (!pairedReady || savingRef.current) return

    setSelectedSensorIds([])
    setSensorPickerSearch('')
    setActionError(null)
    setPickerRevision((current) => current + 1)
    setPickerOpen(true)
  }

  function closeSensorPicker() {
    if (savingRef.current) return

    resetPicker()
  }

  function changeSensorPickerSearch(value) {
    if (savingRef.current) return

    setSensorPickerSearch(value)
  }

  function togglePickerSensor(sensorId) {
    if (!sensorsReady || savingRef.current) return

    const id = String(sensorId)

    if (
      !availableSensors.some((sensor) => String(getSensorId(sensor)) === id)
    ) {
      return
    }

    setSelectedSensorIds((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id],
    )
  }

  async function runMutation(action, closePicker = false) {
    if (!pairedReady || savingRef.current) return false

    savingRef.current = true
    setIsPairedSaving(true)
    setActionError(null)

    try {
      await action()

      if (closePicker) {
        resetPicker()
      }

      return true
    } catch (error) {
      setActionError(error)
      return false
    } finally {
      setRevision((current) => current + 1)
      savingRef.current = false
      setIsPairedSaving(false)
    }
  }

  function addSelectedSensors() {
    if (!pickerOpen || !sensorsReady) return false

    const ids = availableSensors
      .map(getSensorId)
      .filter((id) => selectedSensorIds.includes(String(id)))
      .map(Number)

    if (!ids.length) return false

    return runMutation(
      () => api.setAdminEquipmentPaired(equipmentId, ids),
      true,
    )
  }

  function removePairedSensor(sensorId) {
    if (!pairedSensorIds.has(String(sensorId))) return false

    return runMutation(() => api.removeAdminEquipmentPaired(sensorId))
  }

  return {
    pairedSensors,
    pairedError,
    isPairedLoading,
    isPairedSaving,
    canOpenSensorPicker: pairedReady,

    isSensorPickerOpen: canLoad && pickerOpen,
    isSensorsLoading,
    sensorPickerSearch,
    selectedSensorIds,
    filteredAvailableSensors,

    openSensorPicker,
    closeSensorPicker,
    changeSensorPickerSearch,
    togglePickerSensor,
    addSelectedSensors,
    removePairedSensor,
  }
}
