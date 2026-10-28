import { useEffect, useState } from 'react'
import {
  createEventFilters,
  formatDateForServer,
} from '../model/equipmentForms'

const EMPTY_ITEMS = []

export default function useAdminEquipmentTabsViewModel({
  api,
  equipment,
  activeTab,
  tabRevision = 0,
}) {
  const [eventFilters, setEventFilters] = useState(createEventFilters)

  const [eventQuery, setEventQuery] = useState(() => ({
    filters: createEventFilters(),
    revision: 0,
  }))

  const eventsState = useEquipmentTabData({
    api,
    resourceId: equipment?.id,
    tab: 'events',
    enabled: activeTab === 'events',
    tabRevision,
    filters: eventQuery.filters,
    filterRevision: eventQuery.revision,
  })

  const certificatesState = useEquipmentTabData({
    api,
    resourceId: equipment?.uid,
    tab: 'certificates',
    enabled: activeTab === 'certificates',
    tabRevision,
  })

  function changeEventFilter(name, value) {
    if (!Object.hasOwn(eventFilters, name)) return

    setEventFilters((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function applyEventFilters() {
    setEventQuery((current) => ({
      filters: { ...eventFilters },
      revision: current.revision + 1,
    }))
  }

  function resetEventFilters() {
    const filters = createEventFilters()

    setEventFilters(filters)

    setEventQuery((current) => ({
      filters,
      revision: current.revision + 1,
    }))
  }

  return {
    events: eventsState.items,
    isEventsLoading: eventsState.isLoading,
    eventsError: eventsState.error,

    certificates: certificatesState.items,
    isCertificatesLoading: certificatesState.isLoading,
    certificatesError: certificatesState.error,

    eventFilters,
    changeEventFilter,
    applyEventFilters,
    resetEventFilters,
  }
}

function useEquipmentTabData({
  api,
  resourceId,
  tab,
  enabled,
  tabRevision,
  filters = null,
  filterRevision = 0,
}) {
  const [result, setResult] = useState({
    api: null,
    tab: null,
    key: null,
    items: [],
    error: null,
  })

  const canLoad = enabled && Boolean(resourceId)

  const requestKey = JSON.stringify([
    resourceId ?? null,
    tabRevision,
    filters,
    filterRevision,
  ])

  useEffect(() => {
    if (!canLoad) return

    let active = true

    async function load() {
      try {
        let items

        if (tab === 'events') {
          items = await api.fetchAdminEquipmentEvents(resourceId, {
            ...filters,
            dateStart: formatDateForServer(filters.dateStart),
            dateFinish: filters.dateFinish
              ? `${filters.dateFinish} 23:59:59`
              : null,
          })
        } else {
          items = await api.fetchAdminEquipmentCertificates(resourceId)
        }

        if (!active) return

        setResult({
          api,
          tab,
          key: requestKey,
          items,
          error: null,
        })
      } catch (error) {
        if (!active) return

        setResult({
          api,
          tab,
          key: requestKey,
          items: [],
          error,
        })
      }
    }

    load()

    return () => {
      active = false
    }
  }, [api, canLoad, resourceId, tab, requestKey, filters])

  const isCurrent =
    canLoad &&
    result.api === api &&
    result.tab === tab &&
    result.key === requestKey

  return {
    items: isCurrent ? result.items : EMPTY_ITEMS,
    error: isCurrent ? result.error : null,
    isLoading: canLoad && !isCurrent,
  }
}
