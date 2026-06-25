import { useEffect, useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import {
  blockAdminEquipment,
  checkAdminEquipment,
  createAdminEquipment,
  findAdminEquipment,
  getAdminEquipment,
  removeAdminEquipment,
  unblockAdminEquipment,
  updateAdminEquipmentOptions,
  addAdminEquipmentPermissions,
  fetchAdminEquipmentPermissions,
  removeAdminEquipmentPermission,
  fetchAdminEquipmentEvents,
  fetchAdminEquipmentCertificates,
  fetchAdminEquipmentPaired,
  setAdminEquipmentPaired,
  removeAdminEquipmentPaired,
} from '../features/admin-equipment/api/adminEquipmentApi'
import { findAdminUsers } from '../features/admin-users/api/adminUsersApi'
import { findAdminSensors } from '../features/admin-sensors/api/adminSensorsApi'
import './adminEquipmentPage.css'

const ownedOptions = [
  { value: 'all', label: 'Все' },
  { value: 'owned', label: 'Активировано' },
  { value: 'unowned', label: 'Не активировано' },
]

const eventLevelOptions = [
  { value: 'all', label: 'Все уровни' },
  { value: 'info', label: 'Информация' },
  { value: 'warn', label: 'Предупреждение' },
  { value: 'error', label: 'Ошибка' },
]

const eventTypeOptions = [
  { value: 'all', label: 'Все типы' },
  { value: 'equipment.onLaunch', label: 'Запуск' },
  { value: 'equipment.onStart', label: 'Работа' },
  { value: 'equipment.onStop', label: 'Стоп' },
  { value: 'equipment.onError', label: 'Ошибка' },
  { value: 'equipment.unSubscribed', label: 'Связь утеряна' },
  { value: 'equipment.onSubscribe', label: 'Связь установлена' },
  { value: 'equipment.changeOptions', label: 'Настройки изменены' },
]

function getRoles(user) {
  if (Array.isArray(user?.roles)) {
    return user.roles
  }

  return String(user?.roles || '')
    .split(',')
    .map((role) => role.trim())
    .filter(Boolean)
}

function isSuperAdmin(user) {
  return getRoles(user).includes('super')
}

function createEventFilters() {
  return {
    level: 'all',
    type: 'all',
    dateStart: '',
    dateFinish: '',
  }
}

function formatDateTime(value) {
  if (!value) return '-'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat('ru-RU', {
    dateStyle: 'short',
    timeStyle: 'medium',
  }).format(date)
}

function getEventTypeLabel(type) {
  return (
    eventTypeOptions.find((item) => item.value === type)?.label || type || '-'
  )
}

function createEquipmentForm() {
  return {
    uid: '',
    model: 'all',
    date_made: '',
    date_distrib: '',
  }
}

function formatDateForServer(value) {
  if (!value) {
    return null
  }

  return `${value} 00:00:00`
}

function createOptionsForm(equipment = {}) {
  return {
    name: equipment.name || '',
    description: equipment.description || '',
    location: equipment.location || '',
  }
}

function formatValue(value) {
  if (value === null || value === undefined || value === '') {
    return '-'
  }

  return String(value)
}

function getUnitId(authData) {
  return authData?.unit?.id ?? authData?.unit?.wuid ?? authData?.user?.unit
}

function getEquipmentUnitId(equipment) {
  return (
    equipment?.unit ??
    equipment?.unit_id ??
    equipment?.unitId ??
    equipment?.units ??
    equipment?.units_id ??
    equipment?.wuid ??
    null
  )
}

function mergeEquipmentDetail(listItem, detail) {
  return {
    ...detail,
    unit: getEquipmentUnitId(detail) ?? getEquipmentUnitId(listItem),
    units_name: detail?.units_name ?? listItem?.units_name,
  }
}

function mapOwnedFilter(value) {
  switch (value) {
    case 'owned':
      return 1
    case 'unowned':
      return 0
    default:
      return null
  }
}

function formatDate(value) {
  if (!value) {
    return '-'
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  return new Intl.DateTimeFormat('ru-RU').format(date)
}

function getEquipmentId(item) {
  return item?.id
}

function getUserId(user) {
  return user?.uId ?? user?.id ?? user?.user
}

function getPermissionUserId(item) {
  return (
    item?.uId ?? item?.user ?? item?.user_id ?? item?.userid ?? item?.userId
  )
}

function getSensorId(sensor) {
  return sensor?.id ?? sensor?.sensor ?? sensor?.sensor_id ?? sensor?.sensorId
}

function isSensorPaired(sensor) {
  return (
    Number(sensor?.owner) > 0 ||
    Number(sensor?.device) > 0 ||
    Number(sensor?.permission) > 0
  )
}

function formatSensorName(sensor) {
  return sensor?.name || sensor?.address || `Датчик ${getSensorId(sensor)}`
}

function formatUserName(user) {
  return (
    user?.name ||
    user?.email ||
    user?.phone ||
    `Пользователь ${getUserId(user)}`
  )
}

function normalizePermission(permission, users) {
  const explicitUserId =
    permission?.uId ??
    permission?.user ??
    permission?.user_id ??
    permission?.userid ??
    permission?.userId

  const matchedUser = users.find((user) => {
    const userId = getUserId(user)

    return (
      String(userId) === String(explicitUserId) ||
      String(userId) === String(permission?.id) ||
      (!!permission?.email && user.email === permission.email) ||
      (!!permission?.phone && user.phone === permission.phone)
    )
  })

  const userId = explicitUserId ?? getUserId(matchedUser)

  return {
    ...matchedUser,
    ...permission,
    uId: userId,
  }
}

function isBlocked(item) {
  return !Number(item?.enable)
}

function isActivated(item) {
  return Number(item?.permission) > 0 || Number(item?.owner) > 0
}

export default function AdminEquipmentPage() {
  const { authData } = useOutletContext()
  const unitId = getUnitId(authData)

  const isCurrentSuperAdmin = isSuperAdmin(authData?.user)

  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [owned, setOwned] = useState('all')
  const [model, setModel] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [actionError, setActionError] = useState('')
  const [busyId, setBusyId] = useState(null)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [createForm, setCreateForm] = useState(() => createEquipmentForm())
  const [isCreating, setIsCreating] = useState(false)
  const [selectedEquipment, setSelectedEquipment] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [isDetailLoading, setIsDetailLoading] = useState(false)
  const [detailError, setDetailError] = useState('')
  const [optionsForm, setOptionsForm] = useState(() => createOptionsForm())
  const [isOptionsSaving, setIsOptionsSaving] = useState(false)
  const [events, setEvents] = useState([])
  const [eventFilters, setEventFilters] = useState(() => createEventFilters())
  const [isEventsLoading, setIsEventsLoading] = useState(false)
  const [eventsError, setEventsError] = useState('')
  const [certificates, setCertificates] = useState([])
  const [isCertificatesLoading, setIsCertificatesLoading] = useState(false)
  const [certificatesError, setCertificatesError] = useState('')
  const [permissions, setPermissions] = useState([])
  const [users, setUsers] = useState([])
  const [permissionsError, setPermissionsError] = useState('')
  const [isPermissionsLoading, setIsPermissionsLoading] = useState(false)
  const [isPermissionsSaving, setIsPermissionsSaving] = useState(false)
  const [isUserPickerOpen, setIsUserPickerOpen] = useState(false)
  const [userPickerSearch, setUserPickerSearch] = useState('')
  const [selectedPermissionUserIds, setSelectedPermissionUserIds] = useState([])
  const [isUsersLoading, setIsUsersLoading] = useState(false)
  const [pairedSensors, setPairedSensors] = useState([])
  const [pairedError, setPairedError] = useState('')
  const [isPairedLoading, setIsPairedLoading] = useState(false)
  const [isPairedSaving, setIsPairedSaving] = useState(false)
  const [isSensorPickerOpen, setIsSensorPickerOpen] = useState(false)
  const [sensors, setSensors] = useState([])
  const [sensorPickerSearch, setSensorPickerSearch] = useState('')
  const [selectedSensorIds, setSelectedSensorIds] = useState([])
  const [isSensorsLoading, setIsSensorsLoading] = useState(false)

  const filters = useMemo(
    () => ({
      unit: isCurrentSuperAdmin ? null : unitId,
      search: search.trim() || null,
      page: 0,
    }),
    [isCurrentSuperAdmin, unitId, search],
  )

  const modelOptions = useMemo(() => {
    const map = new Map()

    items.forEach((item) => {
      const id = item.model_id ?? item.model

      if (!id) {
        return
      }

      map.set(String(id), item.model_name || `Модель ${id}`)
    })

    return Array.from(map, ([id, name]) => ({ id, name }))
  }, [items])

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (model !== 'all') {
        const itemModel = String(item.model_id ?? item.model ?? '')

        if (itemModel !== String(model)) {
          return false
        }
      }

      const activated = isActivated(item)

      if (owned === 'owned' && !activated) {
        return false
      }

      if (owned === 'unowned' && activated) {
        return false
      }

      return true
    })
  }, [items, model, owned])

  const permissionUserIds = useMemo(
    () =>
      new Set(
        permissions
          .map(getPermissionUserId)
          .filter(Boolean)
          .map((id) => String(id)),
      ),
    [permissions],
  )

  const isAllAllowed =
    users.length > 0 &&
    users.every((user) => permissionUserIds.has(String(getUserId(user))))

  const availableUsers = users.filter(
    (user) => !permissionUserIds.has(String(getUserId(user))),
  )

  const filteredAvailableUsers = useMemo(() => {
    const query = userPickerSearch.trim().toLowerCase()

    if (!query) {
      return availableUsers
    }

    return availableUsers.filter((user) =>
      [user.name, user.email, user.phone]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query)),
    )
  }, [availableUsers, userPickerSearch])

  const pairedSensorIds = useMemo(
    () =>
      new Set(
        pairedSensors
          .map(getSensorId)
          .filter(Boolean)
          .map((id) => String(id)),
      ),
    [pairedSensors],
  )

  const availableSensors = sensors

  const filteredAvailableSensors = useMemo(() => {
    const query = sensorPickerSearch.trim().toLowerCase()

    if (!query) {
      return availableSensors
    }

    return availableSensors.filter((sensor) =>
      [sensor.name, sensor.address, sensor.manufacturer, sensor.firmware]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query)),
    )
  }, [availableSensors, sensorPickerSearch])

  async function loadEquipment(nextFilters = filters) {
    if (!unitId && !isCurrentSuperAdmin) {
      setLoadError('Не найдена организация')
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setLoadError('')

    try {
      const data = await findAdminEquipment(nextFilters)

      setItems(data)
    } catch (error) {
      setLoadError(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      loadEquipment(filters)
    }, 250)

    return () => clearTimeout(timer)
  }, [filters])

  function patchEquipmentPermissionCount(equipmentId, count) {
    setSelectedEquipment((current) =>
      current && getEquipmentId(current) === equipmentId
        ? { ...current, permission: count }
        : current,
    )

    setItems((current) =>
      current.map((item) =>
        getEquipmentId(item) === equipmentId
          ? { ...item, permission: count }
          : item,
      ),
    )
  }

  async function loadPermissions(equipment = selectedEquipment) {
    const id = getEquipmentId(equipment)

    if (!id) {
      return
    }

    setIsPermissionsLoading(true)
    setPermissionsError('')

    try {
      const permissionItems = await fetchAdminEquipmentPermissions(id)

      const normalizedPermissions = permissionItems
        .map((permission) => normalizePermission(permission, users))
        .filter((permission) => getPermissionUserId(permission))

      setPermissions(normalizedPermissions)
      patchEquipmentPermissionCount(id, normalizedPermissions.length)
    } catch (error) {
      setPermissionsError(error.message)
    } finally {
      setIsPermissionsLoading(false)
    }
  }

  async function loadEvents(
    equipment = selectedEquipment,
    filters = eventFilters,
  ) {
    const id = getEquipmentId(equipment)

    if (!id) {
      return
    }

    setIsEventsLoading(true)
    setEventsError('')

    try {
      const data = await fetchAdminEquipmentEvents(id, {
        ...filters,
        dateStart: filters.dateStart ? `${filters.dateStart} 00:00:00` : null,
        dateFinish: filters.dateFinish
          ? `${filters.dateFinish} 23:59:59`
          : null,
      })

      setEvents(data)
    } catch (error) {
      setEventsError(error.message)
    } finally {
      setIsEventsLoading(false)
    }
  }

  function handleEventFilterChange(event) {
    const { name, value } = event.target

    setEventFilters((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function handleEventFilterSubmit(event) {
    event.preventDefault()
    loadEvents(selectedEquipment, eventFilters)
  }

  function handleEventFilterReset() {
    const nextFilters = createEventFilters()

    setEventFilters(nextFilters)
    loadEvents(selectedEquipment, nextFilters)
  }

  async function loadCertificates(equipment = selectedEquipment) {
    if (!equipment?.uid) {
      setCertificates([])
      return
    }

    setIsCertificatesLoading(true)
    setCertificatesError('')

    try {
      const data = await fetchAdminEquipmentCertificates(equipment.uid)

      setCertificates(data)
    } catch (error) {
      setCertificatesError(error.message)
    } finally {
      setIsCertificatesLoading(false)
    }
  }

  function handleDetailTabChange(tab) {
    setActiveTab(tab)

    if (tab === 'permissions') {
      loadPermissions()
    }

    if (tab === 'events') {
      loadEvents()
    }

    if (tab === 'certificates') {
      loadCertificates()
    }

    if (tab === 'paired') {
      loadPairedSensors()
    }
  }

  async function loadPermissionUsers() {
    setIsUsersLoading(true)
    setPermissionsError('')

    try {
      const permissionUnitId = getEquipmentUnitId(selectedEquipment)

      if (!permissionUnitId) {
        throw new Error('Не найдена организация оборудования')
      }

      const userItems = await findAdminUsers({
        unit: permissionUnitId,
        page: 0,
      })

      setUsers(userItems)
      setPermissions((current) =>
        current.map((permission) => normalizePermission(permission, userItems)),
      )

      return userItems
    } finally {
      setIsUsersLoading(false)
    }
  }

  async function openUserPicker() {
    setSelectedPermissionUserIds([])
    setUserPickerSearch('')
    setIsUserPickerOpen(true)

    if (!users.length) {
      try {
        await loadPermissionUsers()
      } catch (error) {
        setPermissionsError(error.message)
      }
    }
  }

  function closeUserPicker() {
    setIsUserPickerOpen(false)
    setSelectedPermissionUserIds([])
    setUserPickerSearch('')
  }

  function handleTogglePickerUser(userId) {
    setSelectedPermissionUserIds((current) => {
      const id = String(userId)

      if (current.includes(id)) {
        return current.filter((item) => item !== id)
      }

      return [...current, id]
    })
  }

  async function handleAddSelectedPermissions() {
    if (!selectedEquipment?.id || !selectedPermissionUserIds.length) {
      return
    }

    setIsPermissionsSaving(true)
    setPermissionsError('')

    try {
      await addAdminEquipmentPermissions(
        selectedEquipment.id,
        selectedPermissionUserIds.map(Number),
      )

      closeUserPicker()
      await loadPermissions(selectedEquipment)
    } catch (error) {
      setPermissionsError(error.message)
    } finally {
      setIsPermissionsSaving(false)
    }
  }

  async function handleRemovePermission(userId) {
    if (!selectedEquipment?.id || !userId) {
      return
    }

    setIsPermissionsSaving(true)
    setPermissionsError('')

    try {
      await removeAdminEquipmentPermission(selectedEquipment.id, userId)
      await loadPermissions(selectedEquipment)
    } catch (error) {
      setPermissionsError(error.message)
    } finally {
      setIsPermissionsSaving(false)
    }
  }

  async function handleToggleAllPermissions(event) {
    if (!selectedEquipment?.id) {
      return
    }

    setIsPermissionsSaving(true)
    setPermissionsError('')

    try {
      if (event.target.checked) {
        const missingIds = users
          .map(getUserId)
          .filter(Boolean)
          .filter((id) => !permissionUserIds.has(String(id)))
          .map(Number)

        if (missingIds.length) {
          await addAdminEquipmentPermissions(selectedEquipment.id, missingIds)
        }
      } else {
        const currentIds = permissions.map(getPermissionUserId).filter(Boolean)

        await Promise.all(
          currentIds.map((id) =>
            removeAdminEquipmentPermission(selectedEquipment.id, id),
          ),
        )
      }

      await loadPermissions(selectedEquipment)
    } catch (error) {
      setPermissionsError(error.message)
    } finally {
      setIsPermissionsSaving(false)
    }
  }

  async function loadPairedSensors(equipment = selectedEquipment) {
    const id = getEquipmentId(equipment)

    if (!id) {
      return []
    }

    setIsPairedLoading(true)
    setPairedError('')

    try {
      const data = await fetchAdminEquipmentPaired(id)

      setPairedSensors(data)
      return data
    } catch (error) {
      setPairedError(error.message)
      return []
    } finally {
      setIsPairedLoading(false)
    }
  }

  async function loadAvailableSensors(currentPairedSensors = pairedSensors) {
    setIsSensorsLoading(true)
    setPairedError('')

    try {
      const data = await findAdminSensors({ owned: 0, page: 0 })

      setSensors(data)
    } catch (error) {
      setPairedError(error.message)
    } finally {
      setIsSensorsLoading(false)
    }
  }

  async function openSensorPicker() {
    setSelectedSensorIds([])
    setSensorPickerSearch('')
    setIsSensorPickerOpen(true)

    const currentPairedSensors = pairedSensors.length
      ? pairedSensors
      : await loadPairedSensors()

    await loadAvailableSensors(currentPairedSensors)
  }

  function closeSensorPicker() {
    setIsSensorPickerOpen(false)
    setSelectedSensorIds([])
    setSensorPickerSearch('')
  }

  function handleTogglePickerSensor(sensorId) {
    setSelectedSensorIds((current) => {
      const id = String(sensorId)

      if (current.includes(id)) {
        return current.filter((item) => item !== id)
      }

      return [...current, id]
    })
  }

  async function handleAddSelectedSensors() {
    if (!selectedEquipment?.id || !selectedSensorIds.length) {
      return
    }

    setIsPairedSaving(true)
    setPairedError('')

    try {
      await setAdminEquipmentPaired(
        selectedEquipment.id,
        selectedSensorIds.map(Number),
      )

      closeSensorPicker()
      await loadPairedSensors(selectedEquipment)
    } catch (error) {
      setPairedError(error.message)
    } finally {
      setIsPairedSaving(false)
    }
  }

  async function handleRemovePairedSensor(sensorId) {
    if (!sensorId) {
      return
    }

    setIsPairedSaving(true)
    setPairedError('')

    try {
      await removeAdminEquipmentPaired(sensorId)
      await loadPairedSensors(selectedEquipment)
    } catch (error) {
      setPairedError(error.message)
    } finally {
      setIsPairedSaving(false)
    }
  }

  async function handleBlock(item) {
    const id = getEquipmentId(item)

    setBusyId(id)
    setActionError('')

    try {
      await blockAdminEquipment(id)

      setItems((current) =>
        current.map((row) =>
          getEquipmentId(row) === id ? { ...row, enable: 0 } : row,
        ),
      )
    } catch (error) {
      setActionError(error.message)
    } finally {
      setBusyId(null)
    }
  }

  async function handleUnblock(item) {
    const id = getEquipmentId(item)

    setBusyId(id)
    setActionError('')

    try {
      await unblockAdminEquipment(id)

      setItems((current) =>
        current.map((row) =>
          getEquipmentId(row) === id ? { ...row, enable: 1 } : row,
        ),
      )
    } catch (error) {
      setActionError(error.message)
    } finally {
      setBusyId(null)
    }
  }

  async function handleRemove(item) {
    const id = getEquipmentId(item)
    const name = item.name || item.uid || id

    if (!window.confirm(`Удалить оборудование ${name}?`)) {
      return
    }

    setBusyId(id)
    setActionError('')

    try {
      await removeAdminEquipment(id)

      setItems((current) => current.filter((row) => getEquipmentId(row) !== id))
    } catch (error) {
      setActionError(error.message)
    } finally {
      setBusyId(null)
    }
  }

  function openCreateModal() {
    setCreateForm(createEquipmentForm())
    setIsCreateOpen(true)
  }

  function closeCreateModal() {
    setIsCreateOpen(false)
  }

  function handleCreateChange(event) {
    const { name, value } = event.target

    setCreateForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function handleCreateSubmit(event) {
    event.preventDefault()

    const uid = createForm.uid.trim()

    if (!uid) {
      setActionError('Введите серийный номер')
      return
    }

    if (createForm.model === 'all') {
      setActionError('Выберите модель')
      return
    }

    if (!createForm.date_made) {
      setActionError('Укажите дату производства')
      return
    }

    setIsCreating(true)
    setActionError('')

    try {
      await checkAdminEquipment(uid)

      await createAdminEquipment({
        uid,
        unit: unitId,
        model: createForm.model,
        date_made: formatDateForServer(createForm.date_made),
        date_distrib: formatDateForServer(createForm.date_distrib),
      })

      closeCreateModal()
      await loadEquipment(filters)
    } catch (error) {
      setActionError(error.message)
    } finally {
      setIsCreating(false)
    }
  }

  async function openEquipmentDetail(item) {
    const id = getEquipmentId(item)

    setSelectedEquipment(null)
    setActiveTab('overview')
    setDetailError('')
    setEvents([])
    setEventFilters(createEventFilters())
    setEventsError('')
    setCertificates([])
    setCertificatesError('')
    setPermissions([])
    setUsers([])
    setIsUserPickerOpen(false)
    setSelectedPermissionUserIds([])
    setUserPickerSearch('')
    setPermissionsError('')
    setIsDetailLoading(true)
    setPairedSensors([])
    setSensors([])
    setIsSensorPickerOpen(false)
    setSelectedSensorIds([])
    setSensorPickerSearch('')
    setPairedError('')

    try {
      const data = await getAdminEquipment(id)

      const equipment = mergeEquipmentDetail(item, data)

      setSelectedEquipment(equipment)
      setOptionsForm(createOptionsForm(equipment))
    } catch (error) {
      setDetailError(error.message)
    } finally {
      setIsDetailLoading(false)
    }
  }

  function closeEquipmentDetail() {
    setSelectedEquipment(null)
    setDetailError('')
    setIsDetailLoading(false)
    setPermissions([])
    setEvents([])
    setEventFilters(createEventFilters())
    setEventsError('')
    setCertificates([])
    setCertificatesError('')
    setUsers([])
    setIsUserPickerOpen(false)
    setSelectedPermissionUserIds([])
    setUserPickerSearch('')
    setPermissionsError('')
    setPairedSensors([])
    setSensors([])
    setIsSensorPickerOpen(false)
    setSelectedSensorIds([])
    setSensorPickerSearch('')
    setPairedError('')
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

    if (!selectedEquipment?.id) {
      return
    }

    setIsOptionsSaving(true)
    setActionError('')

    try {
      const options = {
        name: optionsForm.name,
        description: optionsForm.description,
        location: optionsForm.location,
        unit: getEquipmentUnitId(selectedEquipment)
          ? Number(getEquipmentUnitId(selectedEquipment))
          : null,
        units_name: selectedEquipment.units_name || authData?.unit?.name || '',
      }

      await updateAdminEquipmentOptions(selectedEquipment.id, options)

      setSelectedEquipment((current) => ({
        ...current,
        ...options,
      }))

      setItems((current) =>
        current.map((item) =>
          getEquipmentId(item) === selectedEquipment.id
            ? { ...item, ...options }
            : item,
        ),
      )
    } catch (error) {
      setActionError(error.message)
    } finally {
      setIsOptionsSaving(false)
    }
  }

  return (
    <section className="admin-equipment-page">
      <header className="admin-equipment-page__header">
        <div>
          <h1>Оборудование</h1>
          <p>{filteredItems.length} всего</p>
        </div>

        <button
          type="button"
          className="admin-equipment-page__create"
          disabled={!unitId}
          onClick={openCreateModal}
        >
          Добавить
        </button>
      </header>

      <div className="admin-equipment-filters">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Поиск"
        />

        <select
          value={owned}
          onChange={(event) => setOwned(event.target.value)}
        >
          {ownedOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <select
          value={model}
          onChange={(event) => setModel(event.target.value)}
        >
          <option value="all">Все модели</option>
          {modelOptions.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        <button type="button" onClick={() => loadEquipment(filters)}>
          Обновить
        </button>
      </div>

      {loadError && (
        <div className="admin-equipment-page__error">{loadError}</div>
      )}
      {actionError && (
        <div className="admin-equipment-page__error">{actionError}</div>
      )}

      <div className="admin-equipment-table">
        <div className="admin-equipment-table__head">
          <span>Статус</span>
          <span>ID</span>
          <span>Серийный номер</span>
          <span>Дата</span>
          <span>Модель</span>
          <span>Тип</span>
          <span>Название</span>
          <span>Ошибки</span>
          <span>Действия</span>
        </div>

        {filteredItems.map((item) => {
          const id = getEquipmentId(item)
          const blocked = isBlocked(item)

          return (
            <div className="admin-equipment-table__row" key={id}>
              <span>
                {blocked ? (
                  <span className="admin-equipment-status admin-equipment-status--blocked">
                    Заблокировано
                  </span>
                ) : isActivated(item) ? (
                  <span className="admin-equipment-status admin-equipment-status--active">
                    Активировано
                  </span>
                ) : (
                  <span className="admin-equipment-status">
                    Не активировано
                  </span>
                )}
              </span>

              <span>{id}</span>
              <span>{item.uid || '-'}</span>
              <span>{formatDate(item.date_made)}</span>
              <span>{item.model_name || '-'}</span>
              <span>{item.kind || '-'}</span>
              <span>{item.name || '-'}</span>
              <span>{item.errors ?? 0}</span>

              <span className="admin-equipment-table__actions">
                <button
                  type="button"
                  disabled={busyId === id}
                  onClick={() => openEquipmentDetail(item)}
                >
                  Просмотр
                </button>

                {blocked ? (
                  <button
                    type="button"
                    disabled={busyId === id}
                    onClick={() => handleUnblock(item)}
                  >
                    Разблокировать
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={busyId === id}
                    onClick={() => handleBlock(item)}
                  >
                    Блокировать
                  </button>
                )}

                <button
                  type="button"
                  disabled={busyId === id || Number(item.permission) > 0}
                  onClick={() => handleRemove(item)}
                >
                  Удалить
                </button>
              </span>
            </div>
          )
        })}

        {isLoading && (
          <div className="admin-equipment-table__empty">
            Загрузка оборудования...
          </div>
        )}

        {!isLoading && !filteredItems.length && (
          <div className="admin-equipment-table__empty">
            Оборудование не найдено
          </div>
        )}
      </div>

      {isCreateOpen && (
        <div className="admin-equipment-modal">
          <div className="admin-equipment-modal__dialog">
            <h2>Добавить оборудование</h2>

            <form
              className="admin-equipment-form"
              onSubmit={handleCreateSubmit}
            >
              <label>
                Серийный номер
                <input
                  name="uid"
                  value={createForm.uid}
                  onChange={handleCreateChange}
                  placeholder="UIN"
                />
              </label>

              <label>
                Модель
                <select
                  name="model"
                  value={createForm.model}
                  onChange={handleCreateChange}
                >
                  <option value="all">Выберите модель</option>
                  {modelOptions.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Дата производства
                <input
                  type="date"
                  name="date_made"
                  value={createForm.date_made}
                  onChange={handleCreateChange}
                />
              </label>

              <label>
                Дата продажи
                <input
                  type="date"
                  name="date_distrib"
                  value={createForm.date_distrib}
                  onChange={handleCreateChange}
                />
              </label>

              <div className="admin-equipment-form__actions">
                <button type="submit" disabled={isCreating}>
                  {isCreating ? 'Создание...' : 'Создать'}
                </button>

                <button type="button" onClick={closeCreateModal}>
                  Закрыть
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {(selectedEquipment || isDetailLoading || detailError) && (
        <div className="admin-equipment-modal">
          <div className="admin-equipment-modal__dialog admin-equipment-modal__dialog--wide">
            <div className="admin-equipment-detail__header">
              <div>
                <h2>{selectedEquipment?.name || 'Оборудование'}</h2>
                <p>{selectedEquipment?.uid || selectedEquipment?.id || ''}</p>
              </div>

              <button type="button" onClick={closeEquipmentDetail}>
                Закрыть
              </button>
            </div>

            {isDetailLoading && (
              <div className="admin-equipment-table__empty">Загрузка...</div>
            )}

            {detailError && (
              <div className="admin-equipment-page__error">{detailError}</div>
            )}

            {selectedEquipment && (
              <>
                <nav className="admin-equipment-detail__tabs">
                  <button
                    type="button"
                    className={activeTab === 'overview' ? 'is-active' : ''}
                    onClick={() => handleDetailTabChange('overview')}
                  >
                    Обзор
                  </button>

                  <button
                    type="button"
                    className={activeTab === 'options' ? 'is-active' : ''}
                    onClick={() => handleDetailTabChange('options')}
                  >
                    Настройки
                  </button>

                  <button
                    type="button"
                    className={activeTab === 'certificates' ? 'is-active' : ''}
                    onClick={() => handleDetailTabChange('certificates')}
                  >
                    Сертификаты
                  </button>

                  <button
                    type="button"
                    className={activeTab === 'events' ? 'is-active' : ''}
                    onClick={() => handleDetailTabChange('events')}
                  >
                    События
                  </button>

                  <button
                    type="button"
                    className={activeTab === 'permissions' ? 'is-active' : ''}
                    onClick={() => handleDetailTabChange('permissions')}
                  >
                    Разрешения
                  </button>

                  <button
                    type="button"
                    className={activeTab === 'paired' ? 'is-active' : ''}
                    onClick={() => handleDetailTabChange('paired')}
                  >
                    Сопряжение
                  </button>
                </nav>

                {activeTab === 'overview' && (
                  <div className="admin-equipment-detail__grid">
                    <div>
                      <span>ID</span>
                      <strong>{formatValue(selectedEquipment.id)}</strong>
                    </div>

                    <div>
                      <span>Серийный номер</span>
                      <strong>{formatValue(selectedEquipment.uid)}</strong>
                    </div>

                    <div>
                      <span>Модель</span>
                      <strong>
                        {formatValue(selectedEquipment.model_name)}
                      </strong>
                    </div>

                    <div>
                      <span>Тип модели</span>
                      <strong>{formatValue(selectedEquipment.kind)}</strong>
                    </div>

                    <div>
                      <span>Дата производства</span>
                      <strong>{formatDate(selectedEquipment.date_made)}</strong>
                    </div>

                    <div>
                      <span>Дата продажи</span>
                      <strong>
                        {formatDate(selectedEquipment.date_distrib)}
                      </strong>
                    </div>

                    <div>
                      <span>Переносное</span>
                      <strong>
                        {Number(selectedEquipment.is_portable) ? 'Да' : 'Нет'}
                      </strong>
                    </div>

                    <div>
                      <span>Организация</span>
                      <strong>
                        {formatValue(selectedEquipment.units_name)}
                      </strong>
                    </div>

                    <div>
                      <span>Название</span>
                      <strong>{formatValue(selectedEquipment.name)}</strong>
                    </div>

                    <div>
                      <span>Локация</span>
                      <strong>{formatValue(selectedEquipment.location)}</strong>
                    </div>

                    <div className="admin-equipment-detail__grid-wide">
                      <span>Описание</span>
                      <strong>
                        {formatValue(selectedEquipment.description)}
                      </strong>
                    </div>

                    <div className="admin-equipment-detail__grid-wide">
                      <span>Документация</span>
                      <strong>{formatValue(selectedEquipment.docs)}</strong>
                    </div>
                  </div>
                )}

                {activeTab === 'options' && (
                  <form
                    className="admin-equipment-form"
                    onSubmit={handleOptionsSubmit}
                  >
                    <label>
                      Название
                      <input
                        name="name"
                        value={optionsForm.name}
                        onChange={handleOptionsChange}
                      />
                    </label>

                    <label>
                      Описание
                      <input
                        name="description"
                        value={optionsForm.description}
                        onChange={handleOptionsChange}
                      />
                    </label>

                    <label>
                      Локация
                      <input
                        name="location"
                        value={optionsForm.location}
                        onChange={handleOptionsChange}
                      />
                    </label>

                    <div className="admin-equipment-form__actions">
                      <button type="submit" disabled={isOptionsSaving}>
                        {isOptionsSaving ? 'Сохранение...' : 'Сохранить'}
                      </button>
                    </div>
                  </form>
                )}

                {activeTab === 'certificates' && (
                  <div className="admin-equipment-certificates">
                    {certificatesError && (
                      <div className="admin-equipment-page__error">
                        {certificatesError}
                      </div>
                    )}

                    {isCertificatesLoading ? (
                      <div className="admin-equipment-table__empty">
                        Загрузка сертификатов...
                      </div>
                    ) : certificates.length ? (
                      <div className="admin-equipment-certificates__table">
                        <div className="admin-equipment-certificates__head">
                          <span>ID</span>
                          <span>Дата</span>
                          <span>CA</span>
                          <span>Срок действия</span>
                          <span>Тип</span>
                          <span>Состояние</span>
                        </div>

                        {certificates.map((certificate, index) => (
                          <div
                            className="admin-equipment-certificates__row"
                            key={certificate.id ?? index}
                          >
                            <span>{formatValue(certificate.id)}</span>
                            <span>{formatDateTime(certificate.time)}</span>
                            <span>{formatValue(certificate.ca)}</span>
                            <span>{formatValue(certificate.expiry)}</span>
                            <span>{formatValue(certificate.type)}</span>
                            <span>{formatValue(certificate.state)}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="admin-equipment-table__empty">
                        Сертификаты не найдены
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'events' && (
                  <div className="admin-equipment-events">
                    <form
                      className="admin-equipment-events__filters"
                      onSubmit={handleEventFilterSubmit}
                    >
                      <select
                        name="level"
                        value={eventFilters.level}
                        onChange={handleEventFilterChange}
                      >
                        {eventLevelOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>

                      <select
                        name="type"
                        value={eventFilters.type}
                        onChange={handleEventFilterChange}
                      >
                        {eventTypeOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>

                      <input
                        type="date"
                        name="dateStart"
                        value={eventFilters.dateStart}
                        onChange={handleEventFilterChange}
                      />

                      <input
                        type="date"
                        name="dateFinish"
                        value={eventFilters.dateFinish}
                        onChange={handleEventFilterChange}
                      />

                      <button type="submit" disabled={isEventsLoading}>
                        Применить
                      </button>

                      <button
                        type="button"
                        disabled={isEventsLoading}
                        onClick={handleEventFilterReset}
                      >
                        Сбросить
                      </button>
                    </form>

                    {eventsError && (
                      <div className="admin-equipment-page__error">
                        {eventsError}
                      </div>
                    )}

                    {isEventsLoading ? (
                      <div className="admin-equipment-table__empty">
                        Загрузка событий...
                      </div>
                    ) : events.length ? (
                      <div className="admin-equipment-events__table">
                        <div className="admin-equipment-events__head">
                          <span>Время</span>
                          <span>Уровень</span>
                          <span>Тип</span>
                          <span>Сообщение</span>
                        </div>

                        {events.map((event, index) => (
                          <div
                            className="admin-equipment-events__row"
                            key={event.id ?? index}
                          >
                            <span>{formatDateTime(event.date)}</span>
                            <span>{formatValue(event.level)}</span>
                            <span>{getEventTypeLabel(event.type)}</span>
                            <span>{formatValue(event.message)}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="admin-equipment-table__empty">
                        События не найдены
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'permissions' && (
                  <div className="admin-equipment-permissions">
                    <div className="admin-equipment-permissions__toolbar">
                      <label className="admin-equipment-permissions__all">
                        <input
                          type="checkbox"
                          checked={isAllAllowed}
                          disabled={isPermissionsSaving || isUsersLoading}
                          onChange={handleToggleAllPermissions}
                        />
                        <span>Для всех</span>
                      </label>

                      <button
                        type="button"
                        className="admin-equipment-permissions__add"
                        disabled={isPermissionsSaving || isUsersLoading}
                        onClick={openUserPicker}
                      >
                        {isUsersLoading
                          ? 'Загрузка...'
                          : 'Добавить сотрудников'}
                      </button>
                    </div>

                    {permissionsError && (
                      <div className="admin-equipment-page__error">
                        {permissionsError}
                      </div>
                    )}

                    {isPermissionsLoading ? (
                      <div className="admin-equipment-table__empty">
                        Загрузка разрешений...
                      </div>
                    ) : permissions.length ? (
                      <div className="admin-equipment-permissions__table">
                        {permissions.map((permission) => {
                          const userId = getPermissionUserId(permission)
                          const user =
                            users.find(
                              (item) =>
                                String(getUserId(item)) === String(userId),
                            ) || permission

                          return (
                            <div
                              className="admin-equipment-permissions__row"
                              key={userId}
                            >
                              <strong>{formatUserName(user)}</strong>
                              <span>{formatValue(user.email)}</span>
                              <span>{formatValue(user.phone)}</span>

                              <button
                                type="button"
                                disabled={isPermissionsSaving || !userId}
                                onClick={() => handleRemovePermission(userId)}
                              >
                                Убрать
                              </button>
                            </div>
                          )
                        })}
                      </div>
                    ) : (
                      <div className="admin-equipment-table__empty">
                        Разрешения не назначены
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'paired' && (
                  <div className="admin-equipment-paired">
                    <div className="admin-equipment-paired__toolbar">
                      <button
                        type="button"
                        className="admin-equipment-permissions__add"
                        disabled={isPairedSaving || isSensorsLoading}
                        onClick={openSensorPicker}
                      >
                        {isSensorsLoading ? 'Загрузка...' : 'Добавить датчики'}
                      </button>
                    </div>

                    {pairedError && (
                      <div className="admin-equipment-page__error">
                        {pairedError}
                      </div>
                    )}

                    {isPairedLoading ? (
                      <div className="admin-equipment-table__empty">
                        Загрузка сопряжения...
                      </div>
                    ) : pairedSensors.length ? (
                      <div className="admin-equipment-paired__table">
                        <div className="admin-equipment-paired__head">
                          <span>ID</span>
                          <span>MAC адрес</span>
                          <span>Название</span>
                          <span>Производитель</span>
                          <span>ПО</span>
                          <span></span>
                        </div>

                        {pairedSensors.map((sensor) => {
                          const sensorId = getSensorId(sensor)

                          return (
                            <div
                              className="admin-equipment-paired__row"
                              key={sensorId}
                            >
                              <span>{formatValue(sensorId)}</span>
                              <span>{formatValue(sensor.address)}</span>
                              <span>{formatSensorName(sensor)}</span>
                              <span>{formatValue(sensor.manufacturer)}</span>
                              <span>{formatValue(sensor.firmware)}</span>

                              <button
                                type="button"
                                disabled={isPairedSaving || !sensorId}
                                onClick={() =>
                                  handleRemovePairedSensor(sensorId)
                                }
                              >
                                Убрать
                              </button>
                            </div>
                          )
                        })}
                      </div>
                    ) : (
                      <div className="admin-equipment-table__empty">
                        Сопряженные датчики не найдены
                      </div>
                    )}
                  </div>
                )}

                {isSensorPickerOpen && (
                  <div className="admin-equipment-picker-modal">
                    <div className="admin-equipment-picker-modal__dialog">
                      <div className="admin-equipment-picker-modal__header">
                        <div>
                          <h3>Добавить датчики</h3>
                          <p>{selectedSensorIds.length} выбрано</p>
                        </div>

                        <button type="button" onClick={closeSensorPicker}>
                          Закрыть
                        </button>
                      </div>

                      <input
                        className="admin-equipment-picker-modal__search"
                        value={sensorPickerSearch}
                        onChange={(event) =>
                          setSensorPickerSearch(event.target.value)
                        }
                        placeholder="Поиск по названию, MAC, производителю или версии ПО"
                      />

                      <div className="admin-equipment-picker-modal__list">
                        {isSensorsLoading && (
                          <div className="admin-equipment-table__empty">
                            Загрузка датчиков...
                          </div>
                        )}

                        {filteredAvailableSensors.map((sensor) => {
                          const sensorId = getSensorId(sensor)
                          const isSelected = selectedSensorIds.includes(
                            String(sensorId),
                          )

                          return (
                            <label
                              className="admin-equipment-picker-modal__item"
                              key={sensorId}
                            >
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() =>
                                  handleTogglePickerSensor(sensorId)
                                }
                              />

                              <span>
                                <strong>{formatSensorName(sensor)}</strong>
                                <small>
                                  {[
                                    sensor.address,
                                    sensor.manufacturer,
                                    sensor.firmware,
                                  ]
                                    .filter(Boolean)
                                    .join(' / ') || '-'}
                                </small>
                              </span>
                            </label>
                          )
                        })}

                        {!isSensorsLoading &&
                          !filteredAvailableSensors.length && (
                            <div className="admin-equipment-table__empty">
                              Доступные датчики не найдены
                            </div>
                          )}
                      </div>

                      <div className="admin-equipment-picker-modal__actions">
                        <button type="button" onClick={closeSensorPicker}>
                          Отмена
                        </button>

                        <button
                          type="button"
                          disabled={!selectedSensorIds.length || isPairedSaving}
                          onClick={handleAddSelectedSensors}
                        >
                          {isPairedSaving ? 'Добавление...' : 'Добавить'}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {isUserPickerOpen && (
                  <div className="admin-equipment-picker-modal">
                    <div className="admin-equipment-picker-modal__dialog">
                      <div className="admin-equipment-picker-modal__header">
                        <div>
                          <h3>Добавить сотрудников</h3>
                          <p>{selectedPermissionUserIds.length} выбрано</p>
                        </div>

                        <button type="button" onClick={closeUserPicker}>
                          Закрыть
                        </button>
                      </div>

                      <input
                        className="admin-equipment-picker-modal__search"
                        value={userPickerSearch}
                        onChange={(event) =>
                          setUserPickerSearch(event.target.value)
                        }
                        placeholder="Поиск по ФИО, почте или телефону"
                      />

                      <div className="admin-equipment-picker-modal__list">
                        {isUsersLoading && (
                          <div className="admin-equipment-table__empty">
                            Загрузка сотрудников...
                          </div>
                        )}
                        {filteredAvailableUsers.map((user) => {
                          const userId = getUserId(user)
                          const isSelected = selectedPermissionUserIds.includes(
                            String(userId),
                          )

                          return (
                            <label
                              className="admin-equipment-picker-modal__item"
                              key={userId}
                            >
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => handleTogglePickerUser(userId)}
                              />

                              <span>
                                <strong>{formatUserName(user)}</strong>
                                <small>
                                  {[user.email, user.phone]
                                    .filter(Boolean)
                                    .join(' · ') || '-'}
                                </small>
                              </span>
                            </label>
                          )
                        })}

                        {!isUsersLoading && !filteredAvailableUsers.length && (
                          <div className="admin-equipment-table__empty">
                            Сотрудники не найдены
                          </div>
                        )}
                      </div>

                      <div className="admin-equipment-picker-modal__actions">
                        <button type="button" onClick={closeUserPicker}>
                          Отмена
                        </button>

                        <button
                          type="button"
                          disabled={
                            !selectedPermissionUserIds.length ||
                            isPermissionsSaving
                          }
                          onClick={handleAddSelectedPermissions}
                        >
                          {isPermissionsSaving ? 'Добавление...' : 'Добавить'}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
