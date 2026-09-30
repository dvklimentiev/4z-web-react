import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate, useOutletContext, useParams } from 'react-router-dom'
import { useTranslation } from '../shared/lib/localization'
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
  {
    value: 'all',
    labelKey: 'adminEquipment.filters.allActivationStates',
  },
  {
    value: 'owned',
    labelKey: 'adminEquipment.filters.activated',
  },
  {
    value: 'unowned',
    labelKey: 'adminEquipment.filters.notActivated',
  },
]

const eventLevelOptions = [
  {
    value: 'all',
    labelKey: 'adminEquipment.events.levels.all',
  },
  {
    value: 'info',
    labelKey: 'adminEquipment.events.levels.info',
  },
  {
    value: 'warn',
    labelKey: 'adminEquipment.events.levels.warning',
  },
  {
    value: 'error',
    labelKey: 'adminEquipment.events.levels.error',
  },
]

const eventTypeOptions = [
  {
    value: 'all',
    labelKey: 'adminEquipment.events.types.all',
  },
  {
    value: 'equipment.onLaunch',
    labelKey: 'adminEquipment.events.types.launch',
  },
  {
    value: 'equipment.onStart',
    labelKey: 'adminEquipment.events.types.start',
  },
  {
    value: 'equipment.onStop',
    labelKey: 'adminEquipment.events.types.stop',
  },
  {
    value: 'equipment.onError',
    labelKey: 'adminEquipment.events.types.error',
  },
  {
    value: 'equipment.unSubscribed',
    labelKey: 'adminEquipment.events.types.connectionLost',
  },
  {
    value: 'equipment.onSubscribe',
    labelKey: 'adminEquipment.events.types.connectionEstablished',
  },
  {
    value: 'equipment.changeOptions',
    labelKey: 'adminEquipment.events.types.optionsChanged',
  },
]

const ADMIN_EQUIPMENT_ERROR_KEYS = {
  adminEquipmentAction: 'adminEquipment.errors.action',
  adminEquipmentLoad: 'adminEquipment.errors.load',
  adminEquipmentModelsLoad: 'adminEquipment.errors.modelsLoad',
  adminEquipmentDetailLoad: 'adminEquipment.errors.detailLoad',
  adminEquipmentEventsLoad: 'adminEquipment.errors.eventsLoad',
  adminEquipmentCertificatesLoad: 'adminEquipment.errors.certificatesLoad',
  adminEquipmentPermissionsLoad: 'adminEquipment.errors.permissionsLoad',
  adminEquipmentSensorsLoad: 'adminEquipment.errors.sensorsLoad',
  adminEquipmentPermissionRemove: 'adminEquipment.errors.permissionRemove',
  adminEquipmentPairingLoad: 'adminEquipment.errors.pairingLoad',
  adminEquipmentPairingRemove: 'adminEquipment.errors.pairingRemove',
  adminEquipmentCheck: 'adminEquipment.errors.check',
  adminEquipmentCreate: 'adminEquipment.errors.create',
  adminEquipmentOptionsSave: 'adminEquipment.errors.optionsSave',
  adminEquipmentStatusChange: 'adminEquipment.errors.statusChange',
  adminEquipmentRemove: 'adminEquipment.errors.remove',
  adminEquipmentPermissionsAdd: 'adminEquipment.errors.permissionsAdd',
  adminEquipmentPairingSave: 'adminEquipment.errors.pairingSave',
  adminEquipmentOrganizationNotFound:
    'adminEquipment.validation.organizationNotFound',
  adminEquipmentEquipmentOrganizationNotFound:
    'adminEquipment.validation.equipmentOrganizationNotFound',
  adminEquipmentSerialNumberRequired:
    'adminEquipment.validation.serialNumberRequired',
  adminEquipmentModelRequired: 'adminEquipment.validation.modelRequired',
  adminEquipmentManufactureDateRequired:
    'adminEquipment.validation.manufactureDateRequired',
}

function getAdminEquipmentErrorText(error, fallbackCode, t) {
  if (!error) {
    return ''
  }

  if (typeof error === 'string') {
    return error
  }

  return (
    error.message ||
    t(
      ADMIN_EQUIPMENT_ERROR_KEYS[error.code] ||
        ADMIN_EQUIPMENT_ERROR_KEYS[fallbackCode] ||
        ADMIN_EQUIPMENT_ERROR_KEYS.adminEquipmentAction,
    )
  )
}

function createAdminEquipmentErrorResult(code, message = '') {
  return {
    code,
    message,
  }
}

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

function formatDateTime(value, intlLocale) {
  if (!value) return '-'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat(intlLocale, {
    dateStyle: 'short',
    timeStyle: 'medium',
  }).format(date)
}

function getEventTypeLabel(type, t) {
  const option = eventTypeOptions.find((item) => item.value === type)

  return option ? t(option.labelKey) : type || '-'
}

function getEventLevelLabel(level, t) {
  const option = eventLevelOptions.find((item) => item.value === level)

  return option ? t(option.labelKey) : level || '-'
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

function formatDate(value, intlLocale) {
  if (!value) {
    return '-'
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  return new Intl.DateTimeFormat(intlLocale).format(date)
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

function formatSensorName(sensor, t) {
  return (
    sensor?.name ||
    sensor?.address ||
    t('adminEquipment.fallbacks.sensor', {
      id: getSensorId(sensor),
    })
  )
}

function formatUserName(user, t) {
  return (
    user?.name ||
    user?.email ||
    user?.phone ||
    t('adminEquipment.fallbacks.user', {
      id: getUserId(user),
    })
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
  const { t, intlLocale } = useTranslation()
  const { authData } = useOutletContext()
  const navigate = useNavigate()
  const { equipmentId } = useParams()
  const unitId = getUnitId(authData)

  const isCurrentSuperAdmin = isSuperAdmin(authData?.user)

  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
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

  const loadErrorText = getAdminEquipmentErrorText(
    loadError,
    'adminEquipmentLoad',
    t,
  )

  const actionErrorText = getAdminEquipmentErrorText(
    actionError,
    'adminEquipmentAction',
    t,
  )

  const detailErrorText = getAdminEquipmentErrorText(
    detailError,
    'adminEquipmentDetailLoad',
    t,
  )

  const eventsErrorText = getAdminEquipmentErrorText(
    eventsError,
    'adminEquipmentEventsLoad',
    t,
  )

  const certificatesErrorText = getAdminEquipmentErrorText(
    certificatesError,
    'adminEquipmentCertificatesLoad',
    t,
  )

  const permissionsErrorText = getAdminEquipmentErrorText(
    permissionsError,
    'adminEquipmentPermissionsLoad',
    t,
  )

  const pairedErrorText = getAdminEquipmentErrorText(
    pairedError,
    'adminEquipmentPairingLoad',
    t,
  )

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 250)

    return () => clearTimeout(timer)
  }, [search])

  const filters = useMemo(
    () => ({
      unit: isCurrentSuperAdmin ? null : unitId,
      search: debouncedSearch.trim() || null,
      page: 0,
    }),
    [isCurrentSuperAdmin, unitId, debouncedSearch],
  )

  const modelOptions = useMemo(() => {
    const map = new Map()

    items.forEach((item) => {
      const id = item.model_id ?? item.model

      if (!id) {
        return
      }

      map.set(
        String(id),
        item.model_name ||
          t('adminEquipment.fallbacks.model', {
            id,
          }),
      )
    })

    return Array.from(map, ([id, name]) => ({ id, name }))
  }, [items, t])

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

  const loadEquipment = useCallback(
    async (nextFilters = filters) => {
      if (!unitId && !isCurrentSuperAdmin) {
        setLoadError(
          createAdminEquipmentErrorResult('adminEquipmentOrganizationNotFound'),
        )
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      setLoadError('')

      try {
        const data = await findAdminEquipment(nextFilters)
        setItems(data)
      } catch (error) {
        setLoadError(error)
      } finally {
        setIsLoading(false)
      }
    },
    [filters, isCurrentSuperAdmin, unitId],
  )

  useEffect(() => {
    if (equipmentId) {
      return
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadEquipment()
  }, [equipmentId, loadEquipment])

  useEffect(() => {
    if (!equipmentId) {
      return
    }

    const id = Number(equipmentId)
    let isActive = true

    async function loadEquipmentDetail() {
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
      setPermissionsError('')
      setPairedSensors([])
      setSensors([])
      setPairedError('')
      setIsDetailLoading(true)

      if (!Number.isInteger(id) || id <= 0) {
        setDetailError(
          createAdminEquipmentErrorResult('adminEquipmentDetailLoad'),
        )
        setIsDetailLoading(false)
        return
      }

      try {
        const data = await getAdminEquipment(id)

        if (!isActive) {
          return
        }

        const equipment = mergeEquipmentDetail({ id }, { id, ...data })

        setSelectedEquipment(equipment)
        setOptionsForm(createOptionsForm(equipment))
      } catch (error) {
        if (isActive) {
          setDetailError(error)
        }
      } finally {
        if (isActive) {
          setIsDetailLoading(false)
        }
      }
    }

    loadEquipmentDetail()

    return () => {
      isActive = false
    }
  }, [equipmentId])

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
      setPermissionsError(error)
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
      setEventsError(error)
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
      setCertificatesError(error)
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
        setPermissionsError(
          createAdminEquipmentErrorResult(
            'adminEquipmentEquipmentOrganizationNotFound',
          ),
        )
        return []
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
        setPermissionsError(error)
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
      setPermissionsError(error)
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
      setPermissionsError(error)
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
      setPermissionsError(error)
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
      setPairedError(error)
      return []
    } finally {
      setIsPairedLoading(false)
    }
  }

  async function loadAvailableSensors() {
    setIsSensorsLoading(true)
    setPairedError('')

    try {
      const data = await findAdminSensors({ owned: 0, page: 0 })

      setSensors(data)
    } catch (error) {
      setPairedError(
        createAdminEquipmentErrorResult(
          'adminEquipmentSensorsLoad',
          error.message || '',
        ),
      )
    } finally {
      setIsSensorsLoading(false)
    }
  }

  async function openSensorPicker() {
    setSelectedSensorIds([])
    setSensorPickerSearch('')
    setIsSensorPickerOpen(true)

    if (!pairedSensors.length) {
      await loadPairedSensors()
    }

    await loadAvailableSensors()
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
      setPairedError(error)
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
      setPairedError(error)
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
      setActionError(error)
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
      setActionError(error)
    } finally {
      setBusyId(null)
    }
  }

  async function handleRemove(item) {
    const id = getEquipmentId(item)
    const name = item.name || item.uid || id

    if (
      !window.confirm(
        t('adminEquipment.actions.confirmRemove', {
          name,
        }),
      )
    ) {
      return
    }

    setBusyId(id)
    setActionError('')

    try {
      await removeAdminEquipment(id)

      setItems((current) => current.filter((row) => getEquipmentId(row) !== id))
    } catch (error) {
      setActionError(error)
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
      setActionError(
        createAdminEquipmentErrorResult('adminEquipmentSerialNumberRequired'),
      )
      return
    }

    if (createForm.model === 'all') {
      setActionError(
        createAdminEquipmentErrorResult('adminEquipmentModelRequired'),
      )
      return
    }

    if (!createForm.date_made) {
      setActionError(
        createAdminEquipmentErrorResult(
          'adminEquipmentManufactureDateRequired',
        ),
      )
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
      setActionError(error)
    } finally {
      setIsCreating(false)
    }
  }

  function openEquipmentDetail(item) {
    const id = getEquipmentId(item)

    if (!id) {
      return
    }

    navigate(`/admin/equipment/${id}`)
  }

  function closeEquipmentDetail() {
    navigate('/admin/equipment')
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
      setActionError(error)
    } finally {
      setIsOptionsSaving(false)
    }
  }

  return (
    <section className="admin-equipment-page">
      {!equipmentId && (
        <>
          <header className="admin-equipment-page__header">
            <div>
              <h1>{t('adminEquipment.title')}</h1>
              <p>
                {t('adminEquipment.total', {
                  count: filteredItems.length,
                })}
              </p>
            </div>

            <button
              type="button"
              className="admin-equipment-page__create"
              disabled={!unitId}
              onClick={openCreateModal}
            >
              {t('adminEquipment.actions.add')}
            </button>
          </header>

          <div className="admin-equipment-filters">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t('adminEquipment.searchPlaceholder')}
            />

            <select
              value={owned}
              onChange={(event) => setOwned(event.target.value)}
            >
              {ownedOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {t(option.labelKey)}
                </option>
              ))}
            </select>

            <select
              value={model}
              onChange={(event) => setModel(event.target.value)}
            >
              <option value="all">
                {t('adminEquipment.filters.allModels')}
              </option>
              {modelOptions.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>

            <button type="button" onClick={() => loadEquipment(filters)}>
              {t('adminEquipment.actions.refresh')}
            </button>
          </div>

          {loadErrorText && (
            <div className="admin-equipment-page__error">{loadErrorText}</div>
          )}
          {actionErrorText && (
            <div className="admin-equipment-page__error">{actionErrorText}</div>
          )}

          <div className="admin-equipment-table">
            <div className="admin-equipment-table__head">
              <span>{t('adminEquipment.columns.status')}</span>
              <span>ID</span>
              <span>{t('adminEquipment.columns.serialNumber')}</span>
              <span>{t('adminEquipment.columns.date')}</span>
              <span>{t('adminEquipment.columns.model')}</span>
              <span>{t('adminEquipment.columns.type')}</span>
              <span>{t('adminEquipment.columns.name')}</span>
              <span>{t('adminEquipment.columns.errors')}</span>
              <span>{t('adminEquipment.columns.actions')}</span>
            </div>

            {filteredItems.map((item) => {
              const id = getEquipmentId(item)
              const blocked = isBlocked(item)

              return (
                <div
                  className="admin-equipment-table__row"
                  key={id}
                  role="link"
                  tabIndex={0}
                  onClick={(event) => {
                    if (event.target.closest('button')) {
                      return
                    }

                    openEquipmentDetail(item)
                  }}
                  onKeyDown={(event) => {
                    if (
                      event.target === event.currentTarget &&
                      event.key === 'Enter'
                    ) {
                      openEquipmentDetail(item)
                    }
                  }}
                >
                  <span>
                    {blocked ? (
                      <span className="admin-equipment-status admin-equipment-status--blocked">
                        {t('adminEquipment.status.blocked')}
                      </span>
                    ) : isActivated(item) ? (
                      <span className="admin-equipment-status admin-equipment-status--active">
                        {t('adminEquipment.status.activated')}
                      </span>
                    ) : (
                      <span className="admin-equipment-status">
                        {t('adminEquipment.status.notActivated')}
                      </span>
                    )}
                  </span>

                  <span>{id}</span>
                  <span>{item.uid || '-'}</span>
                  <span>{formatDate(item.date_made, intlLocale)}</span>
                  <span>{item.model_name || '-'}</span>
                  <span>{item.kind || '-'}</span>
                  <span>{item.name || '-'}</span>
                  <span>{item.errors ?? 0}</span>

                  <span className="admin-equipment-table__actions">
                    {blocked ? (
                      <button
                        type="button"
                        disabled={busyId === id}
                        onClick={() => handleUnblock(item)}
                      >
                        {t('adminEquipment.actions.unblock')}
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={busyId === id}
                        onClick={() => handleBlock(item)}
                      >
                        {t('adminEquipment.actions.block')}
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={busyId === id || Number(item.permission) > 0}
                      onClick={() => handleRemove(item)}
                    >
                      {t('adminEquipment.actions.remove')}
                    </button>
                  </span>
                </div>
              )
            })}

            {isLoading && (
              <div className="admin-equipment-table__empty">
                {t('adminEquipment.states.listLoading')}
              </div>
            )}

            {!isLoading && !filteredItems.length && (
              <div className="admin-equipment-table__empty">
                {t('adminEquipment.states.listEmpty')}
              </div>
            )}
          </div>

          {isCreateOpen && (
            <div className="admin-equipment-modal">
              <div className="admin-equipment-modal__dialog">
                <h2>{t('adminEquipment.modals.add')}</h2>

                <form
                  className="admin-equipment-form"
                  onSubmit={handleCreateSubmit}
                >
                  <label>
                    {t('adminEquipment.fields.serialNumber')}
                    <input
                      name="uid"
                      value={createForm.uid}
                      onChange={handleCreateChange}
                      placeholder="UIN"
                    />
                  </label>

                  <label>
                    {t('adminEquipment.fields.model')}
                    <select
                      name="model"
                      value={createForm.model}
                      onChange={handleCreateChange}
                    >
                      <option value="all">
                        {t('adminEquipment.options.selectModel')}
                      </option>
                      {modelOptions.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    {t('adminEquipment.fields.manufactureDate')}
                    <input
                      type="date"
                      name="date_made"
                      value={createForm.date_made}
                      onChange={handleCreateChange}
                    />
                  </label>

                  <label>
                    {t('adminEquipment.fields.saleDate')}
                    <input
                      type="date"
                      name="date_distrib"
                      value={createForm.date_distrib}
                      onChange={handleCreateChange}
                    />
                  </label>

                  <div className="admin-equipment-form__actions">
                    <button type="submit" disabled={isCreating}>
                      {isCreating
                        ? t('adminEquipment.actions.creating')
                        : t('adminEquipment.actions.create')}
                    </button>

                    <button type="button" onClick={closeCreateModal}>
                      {t('common.actions.close')}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </>
      )}

      {equipmentId && (selectedEquipment || isDetailLoading || detailError) && (
        <div className="admin-equipment-detail-page">
          <div className="admin-equipment-detail__header">
            <div>
              <h2>
                {selectedEquipment?.name ||
                  t('adminEquipment.modals.equipment')}
              </h2>
              <p>{selectedEquipment?.uid || selectedEquipment?.id || ''}</p>
            </div>

            <button type="button" onClick={closeEquipmentDetail}>
              {t('adminEquipment.actions.back')}
            </button>
          </div>

          {actionErrorText && (
            <div className="admin-equipment-page__error">{actionErrorText}</div>
          )}

          {isDetailLoading && (
            <div className="admin-equipment-table__empty">
              {t('adminEquipment.states.detailLoading')}
            </div>
          )}

          {detailErrorText && (
            <div className="admin-equipment-page__error">{detailErrorText}</div>
          )}

          {selectedEquipment && (
            <>
              <nav className="admin-equipment-detail__tabs">
                <button
                  type="button"
                  className={activeTab === 'overview' ? 'is-active' : ''}
                  onClick={() => handleDetailTabChange('overview')}
                >
                  {t('adminEquipment.tabs.overview')}
                </button>

                <button
                  type="button"
                  className={activeTab === 'options' ? 'is-active' : ''}
                  onClick={() => handleDetailTabChange('options')}
                >
                  {t('adminEquipment.tabs.options')}
                </button>

                <button
                  type="button"
                  className={activeTab === 'certificates' ? 'is-active' : ''}
                  onClick={() => handleDetailTabChange('certificates')}
                >
                  {t('adminEquipment.tabs.certificates')}
                </button>

                <button
                  type="button"
                  className={activeTab === 'events' ? 'is-active' : ''}
                  onClick={() => handleDetailTabChange('events')}
                >
                  {t('adminEquipment.tabs.events')}
                </button>

                <button
                  type="button"
                  className={activeTab === 'permissions' ? 'is-active' : ''}
                  onClick={() => handleDetailTabChange('permissions')}
                >
                  {t('adminEquipment.tabs.permissions')}
                </button>

                <button
                  type="button"
                  className={activeTab === 'paired' ? 'is-active' : ''}
                  onClick={() => handleDetailTabChange('paired')}
                >
                  {t('adminEquipment.tabs.pairing')}
                </button>
              </nav>

              {activeTab === 'overview' && (
                <div className="admin-equipment-detail__grid">
                  <div>
                    <span>ID</span>
                    <strong>{formatValue(selectedEquipment.id)}</strong>
                  </div>

                  <div>
                    <span>{t('adminEquipment.fields.serialNumber')}</span>
                    <strong>{formatValue(selectedEquipment.uid)}</strong>
                  </div>

                  <div>
                    <span>{t('adminEquipment.fields.model')}</span>
                    <strong>{formatValue(selectedEquipment.model_name)}</strong>
                  </div>

                  <div>
                    <span>{t('adminEquipment.fields.modelType')}</span>
                    <strong>{formatValue(selectedEquipment.kind)}</strong>
                  </div>

                  <div>
                    <span>{t('adminEquipment.fields.manufactureDate')}</span>
                    <strong>
                      {formatDate(selectedEquipment.date_made, intlLocale)}
                    </strong>
                  </div>

                  <div>
                    <span>{t('adminEquipment.fields.saleDate')}</span>
                    <strong>
                      {formatDate(selectedEquipment.date_distrib, intlLocale)}
                    </strong>
                  </div>

                  <div>
                    <span>{t('adminEquipment.fields.portable')}</span>
                    <strong>
                      {Number(selectedEquipment.is_portable)
                        ? t('common.boolean.yes')
                        : t('common.boolean.no')}
                    </strong>
                  </div>

                  <div>
                    <span>{t('adminEquipment.fields.organization')}</span>
                    <strong>{formatValue(selectedEquipment.units_name)}</strong>
                  </div>

                  <div>
                    <span>{t('adminEquipment.fields.name')}</span>
                    <strong>{formatValue(selectedEquipment.name)}</strong>
                  </div>

                  <div>
                    <span>{t('adminEquipment.fields.location')}</span>
                    <strong>{formatValue(selectedEquipment.location)}</strong>
                  </div>

                  <div className="admin-equipment-detail__grid-wide">
                    <span>{t('adminEquipment.fields.description')}</span>
                    <strong>
                      {formatValue(selectedEquipment.description)}
                    </strong>
                  </div>

                  <div className="admin-equipment-detail__grid-wide">
                    <span>{t('adminEquipment.fields.documentation')}</span>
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
                    {t('adminEquipment.fields.name')}
                    <input
                      name="name"
                      value={optionsForm.name}
                      onChange={handleOptionsChange}
                    />
                  </label>

                  <label>
                    {t('adminEquipment.fields.description')}
                    <input
                      name="description"
                      value={optionsForm.description}
                      onChange={handleOptionsChange}
                    />
                  </label>

                  <label>
                    {t('adminEquipment.fields.location')}
                    <input
                      name="location"
                      value={optionsForm.location}
                      onChange={handleOptionsChange}
                    />
                  </label>

                  <div className="admin-equipment-form__actions">
                    <button type="submit" disabled={isOptionsSaving}>
                      {isOptionsSaving
                        ? t('common.status.saving')
                        : t('common.actions.save')}
                    </button>
                  </div>
                </form>
              )}

              {activeTab === 'certificates' && (
                <div className="admin-equipment-certificates">
                  {certificatesErrorText && (
                    <div className="admin-equipment-page__error">
                      {certificatesErrorText}
                    </div>
                  )}

                  {isCertificatesLoading ? (
                    <div className="admin-equipment-table__empty">
                      {t('adminEquipment.certificates.states.loading')}
                    </div>
                  ) : certificates.length ? (
                    <div className="admin-equipment-certificates__table">
                      <div className="admin-equipment-certificates__head">
                        <span>ID</span>
                        <span>
                          {t('adminEquipment.certificates.columns.date')}
                        </span>
                        <span>CA</span>
                        <span>
                          {t('adminEquipment.certificates.columns.validity')}
                        </span>
                        <span>
                          {t('adminEquipment.certificates.columns.type')}
                        </span>
                        <span>
                          {t('adminEquipment.certificates.columns.state')}
                        </span>
                      </div>

                      {certificates.map((certificate, index) => (
                        <div
                          className="admin-equipment-certificates__row"
                          key={certificate.id ?? index}
                        >
                          <span>{formatValue(certificate.id)}</span>
                          <span>
                            {formatDateTime(certificate.time, intlLocale)}
                          </span>
                          <span>{formatValue(certificate.ca)}</span>
                          <span>{formatValue(certificate.expiry)}</span>
                          <span>{formatValue(certificate.type)}</span>
                          <span>{formatValue(certificate.state)}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="admin-equipment-table__empty">
                      {t('adminEquipment.certificates.states.empty')}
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
                          {t(option.labelKey)}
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
                          {t(option.labelKey)}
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
                      {t('adminEquipment.events.actions.apply')}
                    </button>

                    <button
                      type="button"
                      disabled={isEventsLoading}
                      onClick={handleEventFilterReset}
                    >
                      {t('adminEquipment.events.actions.reset')}
                    </button>
                  </form>

                  {eventsErrorText && (
                    <div className="admin-equipment-page__error">
                      {eventsErrorText}
                    </div>
                  )}

                  {isEventsLoading ? (
                    <div className="admin-equipment-table__empty">
                      {t('adminEquipment.events.states.loading')}
                    </div>
                  ) : events.length ? (
                    <div className="admin-equipment-events__table">
                      <div className="admin-equipment-events__head">
                        <span>{t('adminEquipment.events.columns.time')}</span>
                        <span>{t('adminEquipment.events.columns.level')}</span>
                        <span>{t('adminEquipment.events.columns.type')}</span>
                        <span>
                          {t('adminEquipment.events.columns.message')}
                        </span>
                      </div>

                      {events.map((event, index) => (
                        <div
                          className="admin-equipment-events__row"
                          key={event.id ?? index}
                        >
                          <span>{formatDateTime(event.date, intlLocale)}</span>
                          <span>{getEventLevelLabel(event.level, t)}</span>
                          <span>{getEventTypeLabel(event.type, t)}</span>
                          <span>{formatValue(event.message)}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="admin-equipment-table__empty">
                      {t('adminEquipment.events.states.empty')}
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
                      <span>{t('adminEquipment.permissions.allUsers')}</span>
                    </label>

                    <button
                      type="button"
                      className="admin-equipment-permissions__add"
                      disabled={isPermissionsSaving || isUsersLoading}
                      onClick={openUserPicker}
                    >
                      {isUsersLoading
                        ? t('adminEquipment.permissions.states.usersLoading')
                        : t('adminEquipment.permissions.addUsers')}
                    </button>
                  </div>

                  {permissionsErrorText && (
                    <div className="admin-equipment-page__error">
                      {permissionsErrorText}
                    </div>
                  )}

                  {isPermissionsLoading ? (
                    <div className="admin-equipment-table__empty">
                      {t('adminEquipment.permissions.states.loading')}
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
                            <strong>{formatUserName(user, t)}</strong>
                            <span>{formatValue(user.email)}</span>
                            <span>{formatValue(user.phone)}</span>

                            <button
                              type="button"
                              disabled={isPermissionsSaving || !userId}
                              onClick={() => handleRemovePermission(userId)}
                            >
                              {t('adminEquipment.permissions.actions.remove')}
                            </button>
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="admin-equipment-table__empty">
                      {t('adminEquipment.permissions.states.empty')}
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
                      {isSensorsLoading
                        ? t('adminEquipment.pairing.states.sensorsLoading')
                        : t('adminEquipment.pairing.addSensors')}
                    </button>
                  </div>

                  {pairedErrorText && (
                    <div className="admin-equipment-page__error">
                      {pairedErrorText}
                    </div>
                  )}

                  {isPairedLoading ? (
                    <div className="admin-equipment-table__empty">
                      {t('adminEquipment.pairing.states.loading')}
                    </div>
                  ) : pairedSensors.length ? (
                    <div className="admin-equipment-paired__table">
                      <div className="admin-equipment-paired__head">
                        <span>{t('adminEquipment.pairing.columns.id')}</span>
                        <span>
                          {t('adminEquipment.pairing.columns.macAddress')}
                        </span>
                        <span>{t('adminEquipment.pairing.columns.name')}</span>
                        <span>
                          {t('adminEquipment.pairing.columns.manufacturer')}
                        </span>
                        <span>
                          {t('adminEquipment.pairing.columns.firmware')}
                        </span>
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
                            <span>{formatSensorName(sensor, t)}</span>
                            <span>{formatValue(sensor.manufacturer)}</span>
                            <span>{formatValue(sensor.firmware)}</span>

                            <button
                              type="button"
                              disabled={isPairedSaving || !sensorId}
                              onClick={() => handleRemovePairedSensor(sensorId)}
                            >
                              {t('adminEquipment.pairing.actions.remove')}
                            </button>
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="admin-equipment-table__empty">
                      {t('adminEquipment.pairing.states.empty')}
                    </div>
                  )}
                </div>
              )}

              {isSensorPickerOpen && (
                <div className="admin-equipment-picker-modal">
                  <div className="admin-equipment-picker-modal__dialog">
                    <div className="admin-equipment-picker-modal__header">
                      <div>
                        <h3>{t('adminEquipment.pairing.picker.title')}</h3>
                        <p>
                          {t('adminEquipment.picker.selected', {
                            count: selectedSensorIds.length,
                          })}
                        </p>
                      </div>

                      <button type="button" onClick={closeSensorPicker}>
                        {t('common.actions.close')}
                      </button>
                    </div>

                    <input
                      className="admin-equipment-picker-modal__search"
                      value={sensorPickerSearch}
                      onChange={(event) =>
                        setSensorPickerSearch(event.target.value)
                      }
                      placeholder={t(
                        'adminEquipment.pairing.picker.searchPlaceholder',
                      )}
                    />

                    <div className="admin-equipment-picker-modal__list">
                      {isSensorsLoading && (
                        <div className="admin-equipment-table__empty">
                          {t('adminEquipment.pairing.picker.loading')}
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
                              <strong>{formatSensorName(sensor, t)}</strong>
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
                            {t('adminEquipment.pairing.picker.empty')}
                          </div>
                        )}
                    </div>

                    <div className="admin-equipment-picker-modal__actions">
                      <button type="button" onClick={closeSensorPicker}>
                        {t('common.actions.cancel')}
                      </button>

                      <button
                        type="button"
                        disabled={!selectedSensorIds.length || isPairedSaving}
                        onClick={handleAddSelectedSensors}
                      >
                        {isPairedSaving
                          ? t('adminEquipment.picker.adding')
                          : t('common.actions.add')}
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
                        <h3>{t('adminEquipment.permissions.picker.title')}</h3>
                        <p>
                          {t('adminEquipment.picker.selected', {
                            count: selectedPermissionUserIds.length,
                          })}
                        </p>
                      </div>

                      <button type="button" onClick={closeUserPicker}>
                        {t('common.actions.close')}
                      </button>
                    </div>

                    <input
                      className="admin-equipment-picker-modal__search"
                      value={userPickerSearch}
                      onChange={(event) =>
                        setUserPickerSearch(event.target.value)
                      }
                      placeholder={t(
                        'adminEquipment.permissions.picker.searchPlaceholder',
                      )}
                    />

                    <div className="admin-equipment-picker-modal__list">
                      {isUsersLoading && (
                        <div className="admin-equipment-table__empty">
                          {t('adminEquipment.permissions.picker.loading')}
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
                              <strong>{formatUserName(user, t)}</strong>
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
                          {t('adminEquipment.permissions.picker.empty')}
                        </div>
                      )}
                    </div>

                    <div className="admin-equipment-picker-modal__actions">
                      <button type="button" onClick={closeUserPicker}>
                        {t('common.actions.cancel')}
                      </button>

                      <button
                        type="button"
                        disabled={
                          !selectedPermissionUserIds.length ||
                          isPermissionsSaving
                        }
                        onClick={handleAddSelectedPermissions}
                      >
                        {isPermissionsSaving
                          ? t('adminEquipment.picker.adding')
                          : t('common.actions.add')}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </section>
  )
}
