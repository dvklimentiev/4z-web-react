import { useEffect, useRef, useState } from 'react'
import { createOptionsForm } from '../model/sensorForms'

const TABS = new Set(['overview', 'options', 'parameters', 'events', 'paired'])

const EMPTY_ITEMS = []

function createDetailError() {
  return Object.assign(new Error(), {
    code: 'detailLoad',
  })
}

export default function useAdminSensorViewModel({ api, sensorId }) {
  const key = String(sensorId ?? '')

  const [result, setResult] = useState({
    api: null,
    key: null,
    sensor: null,
    error: null,
  })

  const [tabState, setTabState] = useState({
    id: 'overview',
    revision: 0,
  })

  const [form, setForm] = useState({
    sensor: null,
    values: null,
  })

  const [isOptionsSaving, setIsOptionsSaving] = useState(false)
  const [saveError, setSaveError] = useState(null)
  const savingRef = useRef(false)

  useEffect(() => {
    if (!key) return

    let active = true

    async function load() {
      try {
        const id = Number(key)

        if (!Number.isSafeInteger(id) || id <= 0) {
          throw createDetailError()
        }

        const sensor = await api.getAdminSensor(id)

        if (!sensor) {
          throw createDetailError()
        }

        if (!active) return

        setResult({
          api,
          key,
          sensor,
          error: null,
        })
      } catch (error) {
        if (!active) return

        setResult({
          api,
          key,
          sensor: null,
          error,
        })
      }
    }

    load()

    return () => {
      active = false
    }
  }, [api, key])

  const isCurrent = result.api === api && result.key === key
  const selectedSensor = isCurrent ? result.sensor : null
  const isDetailLoading = Boolean(key) && !isCurrent

  const detailError =
    (isCurrent ? result.error : null) ||
    (saveError?.sensor === selectedSensor ? saveError.error : null)

  const optionsForm =
    form.sensor === selectedSensor && form.values
      ? form.values
      : createOptionsForm(selectedSensor ?? {})

  const activeTab = tabState.id

  const tabOptions = {
    api,
    sensor: selectedSensor,
    activeTab,
    revision: tabState.revision,
  }

  const parametersState = useSensorTab({
    ...tabOptions,
    tab: 'parameters',
  })

  const eventsState = useSensorTab({
    ...tabOptions,
    tab: 'events',
  })

  const pairedState = useSensorTab({
    ...tabOptions,
    tab: 'paired',
  })

  function changeTab(tab) {
    if (!TABS.has(tab) || savingRef.current) return

    setTabState((current) => ({
      id: tab,
      revision: current.revision + 1,
    }))
  }

  function changeOptionsField(name, value) {
    if (!selectedSensor || savingRef.current) return
    if (!Object.hasOwn(optionsForm, name)) return

    setForm({
      sensor: selectedSensor,
      values: {
        ...optionsForm,
        [name]: value,
      },
    })
  }

  async function saveOptions() {
    if (!selectedSensor || savingRef.current) return false

    savingRef.current = true
    setIsOptionsSaving(true)
    setSaveError(null)

    try {
      await api.updateAdminSensorOptions(selectedSensor.id, optionsForm)

      const sensor = await api.getAdminSensor(selectedSensor.id)

      if (!sensor) {
        throw createDetailError()
      }

      setResult({
        api,
        key,
        sensor,
        error: null,
      })

      setForm({
        sensor,
        values: createOptionsForm(sensor),
      })

      return true
    } catch (error) {
      setSaveError({
        sensor: selectedSensor,
        error,
      })

      return false
    } finally {
      savingRef.current = false
      setIsOptionsSaving(false)
    }
  }

  return {
    selectedSensor,
    activeTab,
    isDetailLoading,
    detailError,

    optionsForm,
    isOptionsSaving,

    parameters: parametersState.items,
    isParametersLoading: parametersState.isLoading,
    parametersError: parametersState.error,

    events: eventsState.items,
    isEventsLoading: eventsState.isLoading,
    eventsError: eventsState.error,

    pairedEquipment: pairedState.items,
    isPairedLoading: pairedState.isLoading,
    pairedError: pairedState.error,

    changeTab,
    changeOptionsField,
    saveOptions,
  }
}

function useSensorTab({ api, sensor, activeTab, tab, revision }) {
  const [result, setResult] = useState({
    api: null,
    sensor: null,
    revision: null,
    items: [],
    error: null,
  })

  useEffect(() => {
    if (!sensor || activeTab !== tab) return

    let active = true

    async function load() {
      try {
        let items

        if (tab === 'parameters') {
          items = await api.fetchAdminSensorParameters(sensor.id)
        } else if (tab === 'events') {
          items = await api.fetchAdminSensorEvents(sensor.id)
        } else {
          items = await api.fetchAdminSensorPairedEquipment(sensor)
        }

        if (!active) return

        setResult({
          api,
          sensor,
          revision,
          items,
          error: null,
        })
      } catch (error) {
        if (!active) return

        setResult({
          api,
          sensor,
          revision,
          items: [],
          error,
        })
      }
    }

    load()

    return () => {
      active = false
    }
  }, [api, sensor, activeTab, tab, revision])

  const isCurrent =
    result.api === api &&
    result.sensor === sensor &&
    result.revision === revision

  return {
    items: isCurrent ? result.items : EMPTY_ITEMS,
    error: isCurrent ? result.error : null,
    isLoading: Boolean(sensor && activeTab === tab && !isCurrent),
  }
}
