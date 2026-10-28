import { useEffect, useMemo, useRef, useState } from 'react'
import {
  createSensorForm,
  formatDateForServer,
  isSensorPaired,
} from '../model/sensorForms'

const EMPTY_ITEMS = []

export default function useAdminSensorsViewModel({ api }) {
  const [search, setSearch] = useState('')
  const [owned, setOwned] = useState('all')
  const [revision, setRevision] = useState(0)

  const [result, setResult] = useState({
    api: null,
    key: null,
    items: [],
    error: null,
  })

  const [busyId, setBusyId] = useState(null)
  const [actionError, setActionError] = useState(null)

  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [createForm, setCreateForm] = useState(createSensorForm)
  const [isCreating, setIsCreating] = useState(false)

  const creatingRef = useRef(false)
  const removingRef = useRef(false)

  const searchValue = search.trim()
  const requestKey = JSON.stringify([searchValue, revision])

  // Загрузка списка с задержкой поиска.
  // Ответ предыдущего запроса не заменит новые результаты.
  useEffect(() => {
    let active = true

    async function load() {
      try {
        const items = await api.findAdminSensors({
          search: searchValue || null,
          page: 0,
        })

        if (!active) return

        setResult({
          api,
          key: requestKey,
          items,
          error: null,
        })
      } catch (error) {
        if (!active) return

        setResult({
          api,
          key: requestKey,
          items: [],
          error,
        })
      }
    }

    const timer = setTimeout(load, 250)

    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [api, searchValue, requestKey])

  const isCurrent = result.api === api && result.key === requestKey

  const items = isCurrent ? result.items : EMPTY_ITEMS
  const isLoading = !isCurrent
  const loadError = isCurrent ? result.error : null

  const filteredItems = useMemo(() => {
    return items.filter((sensor) => {
      const paired = isSensorPaired(sensor)

      if (owned === 'owned') return paired
      if (owned === 'unowned') return !paired

      return true
    })
  }, [items, owned])

  function reload() {
    setRevision((current) => current + 1)
  }

  function changeSearch(value) {
    setSearch(value)
  }

  function changeOwned(value) {
    if (!['all', 'owned', 'unowned'].includes(value)) return

    setOwned(value)
  }

  function openCreate() {
    if (creatingRef.current) return

    setActionError(null)
    setCreateForm(createSensorForm())
    setIsCreateOpen(true)
  }

  function closeCreate() {
    if (creatingRef.current) return

    setActionError(null)
    setIsCreateOpen(false)
  }

  function changeCreateField(name, value) {
    if (creatingRef.current) return
    if (!Object.hasOwn(createSensorForm(), name)) return

    setCreateForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function createSensor() {
    if (creatingRef.current) return

    const address = createForm.address.trim()

    if (!address) {
      setActionError({
        code: 'addressRequired',
        message: '',
      })
      return
    }

    creatingRef.current = true
    setIsCreating(true)
    setActionError(null)

    try {
      await api.checkAdminSensor(address)

      await api.createAdminSensor({
        ...createForm,
        address,
        date_made: formatDateForServer(createForm.date_made),
        date_distrib: formatDateForServer(createForm.date_distrib),
      })

      setIsCreateOpen(false)
      setCreateForm(createSensorForm())
      reload()
    } catch (error) {
      setActionError(error)
    } finally {
      creatingRef.current = false
      setIsCreating(false)
    }
  }

  async function removeSensor(sensor) {
    if (removingRef.current || sensor?.id == null) return

    removingRef.current = true
    setBusyId(sensor.id)
    setActionError(null)

    try {
      await api.removeAdminSensor(sensor.id)
      reload()
    } catch (error) {
      setActionError(error)
    } finally {
      removingRef.current = false
      setBusyId(null)
    }
  }

  return {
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
    reload,
  }
}
