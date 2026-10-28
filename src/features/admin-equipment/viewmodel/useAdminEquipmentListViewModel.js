import { useEffect, useMemo, useRef, useState } from 'react'
import {
  createAdminEquipmentErrorResult,
  getEquipmentId,
  getUnitId,
  isActivated,
  isSuperAdmin,
} from '../model/equipmentHelpers'

const EMPTY_ITEMS = []

export default function useAdminEquipmentListViewModel({
  api,
  authData,
  enabled = true,
}) {
  const unitId = getUnitId(authData)
  const isCurrentSuperAdmin = isSuperAdmin(authData?.user)
  const canLoad = isCurrentSuperAdmin || Boolean(unitId)

  const [search, setSearch] = useState('')
  const [owned, setOwned] = useState('all')
  const [model, setModel] = useState('all')
  const [revision, setRevision] = useState(0)

  const [result, setResult] = useState({
    api: null,
    key: null,
    items: [],
    error: null,
  })

  const [busyId, setBusyId] = useState(null)
  const [actionError, setActionError] = useState(null)
  const busyRef = useRef(false)

  const searchValue = search.trim()

  const requestKey = JSON.stringify([
    isCurrentSuperAdmin,
    unitId ?? null,
    searchValue,
    revision,
  ])

  useEffect(() => {
    if (!enabled || !canLoad) return

    let active = true

    async function load() {
      try {
        const items = await api.findAdminEquipment({
          unit: isCurrentSuperAdmin ? null : unitId,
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
  }, [
    api,
    enabled,
    canLoad,
    isCurrentSuperAdmin,
    unitId,
    searchValue,
    requestKey,
  ])

  const isCurrent =
    enabled && canLoad && result.api === api && result.key === requestKey

  const items = isCurrent ? result.items : EMPTY_ITEMS
  const isLoading = enabled && canLoad && !isCurrent

  const loadError =
    enabled && !canLoad
      ? createAdminEquipmentErrorResult('adminEquipmentOrganizationNotFound')
      : isCurrent
        ? result.error
        : null

  const modelOptions = useMemo(() => {
    const models = new Map()

    items.forEach((item) => {
      const id = item.model_id ?? item.model

      if (!id) return

      models.set(String(id), item.model_name || '')
    })

    return Array.from(models, ([id, name]) => ({
      id,
      name,
    }))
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

      if (owned === 'owned') return activated
      if (owned === 'unowned') return !activated

      return true
    })
  }, [items, model, owned])

  function changeSearch(value) {
    setSearch(value)
  }

  function changeOwned(value) {
    if (!['all', 'owned', 'unowned'].includes(value)) return

    setOwned(value)
  }

  function changeModel(value) {
    setModel(value)
  }

  function reload() {
    setRevision((current) => current + 1)
  }

  function patchEquipment(id, changes) {
    setResult((current) => ({
      ...current,
      items: current.items.map((item) =>
        String(getEquipmentId(item)) === String(id)
          ? { ...item, ...changes }
          : item,
      ),
    }))
  }

  async function runAction(item, action) {
    const id = getEquipmentId(item)

    if (id == null || busyRef.current) return false

    busyRef.current = true
    setBusyId(id)
    setActionError(null)

    try {
      if (action === 'block') {
        await api.blockAdminEquipment(id)
      } else if (action === 'unblock') {
        await api.unblockAdminEquipment(id)
      } else {
        await api.removeAdminEquipment(id)
      }

      reload()
      return true
    } catch (error) {
      setActionError(error)
      return false
    } finally {
      busyRef.current = false
      setBusyId(null)
    }
  }

  function blockEquipment(item) {
    return runAction(item, 'block')
  }

  function unblockEquipment(item) {
    return runAction(item, 'unblock')
  }

  function removeEquipment(item) {
    return runAction(item, 'remove')
  }

  return {
    unitId,
    isCurrentSuperAdmin,
    items,
    filteredItems,
    modelOptions,
    search,
    owned,
    model,
    isLoading,
    loadError,
    actionError,
    busyId,

    changeSearch,
    changeOwned,
    changeModel,
    reload,
    patchEquipment,
    blockEquipment,
    unblockEquipment,
    removeEquipment,
  }
}
