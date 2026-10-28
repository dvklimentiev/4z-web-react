import { useCallback, useEffect, useRef, useState } from 'react'
import { createOptionsForm } from '../model/equipmentForms'
import {
  createAdminEquipmentErrorResult,
  getEquipmentUnitId,
  mergeEquipmentDetail,
} from '../model/equipmentHelpers'

const TABS = new Set([
  'overview',
  'options',
  'certificates',
  'events',
  'permissions',
  'paired',
])

export default function useAdminEquipmentDetailViewModel({
  api,
  equipmentId,
  authData,
}) {
  const key = String(equipmentId ?? '')

  const [result, setResult] = useState({
    api: null,
    key: null,
    equipment: null,
    error: null,
  })

  const [activeTab, setActiveTab] = useState('overview')
  const [tabRevision, setTabRevision] = useState(0)

  const [form, setForm] = useState({
    api: null,
    key: null,
    values: null,
  })

  const [isOptionsSaving, setIsOptionsSaving] = useState(false)
  const [saveError, setSaveError] = useState(null)
  const savingRef = useRef(false)

  useEffect(() => {
    let active = true

    async function load() {
      try {
        const id = Number(key)

        if (!Number.isSafeInteger(id) || id <= 0) {
          throw createAdminEquipmentErrorResult('adminEquipmentDetailLoad')
        }

        const data = await api.getAdminEquipment(id)

        if (!data || typeof data !== 'object' || Array.isArray(data)) {
          throw createAdminEquipmentErrorResult('adminEquipmentDetailLoad')
        }

        const equipment = mergeEquipmentDetail({ id }, { ...data, id })

        if (!active) return

        setResult({
          api,
          key,
          equipment,
          error: null,
        })
      } catch (error) {
        if (!active) return

        setResult({
          api,
          key,
          equipment: null,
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
  const selectedEquipment = isCurrent ? result.equipment : null
  const isDetailLoading = !isCurrent
  const detailError = isCurrent ? result.error : null

  const optionsForm =
    form.api === api && form.key === key && form.values
      ? form.values
      : createOptionsForm(selectedEquipment ?? {})

  const optionsError =
    saveError?.api === api && saveError.key === key ? saveError.error : null

  const patchEquipment = useCallback(
    (changes) => {
      setResult((current) => {
        if (current.api !== api || current.key !== key || !current.equipment) {
          return current
        }

        return {
          ...current,
          equipment: {
            ...current.equipment,
            ...changes,
          },
        }
      })
    },
    [api, key],
  )

  function changeTab(tab) {
    if (!TABS.has(tab) || savingRef.current) return

    setActiveTab(tab)
    setTabRevision((current) => current + 1)
  }

  function changeOptionsField(name, value) {
    if (!selectedEquipment || savingRef.current) return
    if (!Object.hasOwn(optionsForm, name)) return

    setForm({
      api,
      key,
      values: {
        ...optionsForm,
        [name]: value,
      },
    })

    setSaveError(null)
  }

  async function saveOptions() {
    if (!selectedEquipment || savingRef.current) return false

    const unitId = getEquipmentUnitId(selectedEquipment)

    const options = {
      name: optionsForm.name,
      description: optionsForm.description,
      location: optionsForm.location,
      unit: unitId ? Number(unitId) : null,
      units_name: selectedEquipment.units_name || authData?.unit?.name || '',
    }

    savingRef.current = true
    setIsOptionsSaving(true)
    setSaveError(null)

    try {
      await api.updateAdminEquipmentOptions(selectedEquipment.id, options)

      patchEquipment(options)

      setForm({
        api,
        key,
        values: createOptionsForm(options),
      })

      return true
    } catch (error) {
      setSaveError({
        api,
        key,
        error,
      })

      return false
    } finally {
      savingRef.current = false
      setIsOptionsSaving(false)
    }
  }

  return {
    selectedEquipment,
    activeTab,
    tabRevision,
    isDetailLoading,
    detailError,

    optionsForm,
    isOptionsSaving,
    optionsError,

    changeTab,
    changeOptionsField,
    saveOptions,
    patchEquipment,
  }
}
