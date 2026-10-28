import { useEffect, useRef, useState } from 'react'
import usePermissionViewModel from './usePermissionViewModel'
import updateFeatureGroupMembers from '../model/service/updateFeatureGroupMembers'

export default function useFeatureGroupEditViewModel({
  featureGroupsApi,
  permissionsApi,
  features,
  featuresLoading,
  featuresError,
  onChanged,
}) {
  const add = usePermissionViewModel({
    permissionsApi,
    featureName: 'access.feature-groups.add',
  })

  const remove = usePermissionViewModel({
    permissionsApi,
    featureName: 'access.feature-groups.removeFrom',
  })

  const [group, setGroup] = useState(null)
  const [members, setMembers] = useState([])
  const [catalogSnapshot, setCatalogSnapshot] = useState([])
  const [selectedIds, setSelectedIds] = useState([])
  const [search, setSearch] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)
  const [ready, setReady] = useState(false)

  const mountedRef = useRef(false)
  const busyRef = useRef(false)
  const controllerRef = useRef(null)

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
      controllerRef.current?.abort()
    }
  }, [])

  const canEdit = add.isAllowed || remove.isAllowed

  async function load(item) {
    if (busyRef.current) return

    busyRef.current = true
    setIsLoading(true)
    setReady(false)
    setError(null)
    setNotice(null)

    const controller = new AbortController()
    controllerRef.current = controller

    try {
      const actual = await featureGroupsApi.features(item.id)

      controller.signal.throwIfAborted()

      if (mountedRef.current) {
        setMembers(actual)
        setSelectedIds(actual.map((feature) => feature.id))
        setReady(true)
      }
    } catch (cause) {
      if (mountedRef.current) setError(cause)
    } finally {
      busyRef.current = false

      if (mountedRef.current) setIsLoading(false)
    }
  }

  function open(item) {
    if (!item || !canEdit || busyRef.current) return

    setGroup(item)
    setCatalogSnapshot(features)
    setSearch('')
    setMembers([])
    setSelectedIds([])
    load(item)
  }

  function close() {
    if (busyRef.current) return

    setGroup(null)
  }

  const options = [
    ...new Map(
      [
        ...catalogSnapshot.filter((feature) =>
          selectedIds.includes(feature.id),
        ),
        ...features,
        ...members,
      ].map((feature) => [feature.id, feature]),
    ).values(),
  ]

  const query = search.trim().toLowerCase()
  const initialIds = members.map((feature) => feature.id)
  const added = selectedIds.filter((id) => !initialIds.includes(id))
  const removed = initialIds.filter((id) => !selectedIds.includes(id))
  const hasChanges = added.length > 0 || removed.length > 0
  const permissionsReady = !add.isLoading && !remove.isLoading

  const permitted =
    (!added.length || add.isAllowed) && (!removed.length || remove.isAllowed)

  const locked = isLoading || isSaving || !ready

  function canToggle(id) {
    if (
      locked ||
      !permissionsReady ||
      !options.some((item) => item.id === id)
    ) {
      return false
    }

    if (initialIds.includes(id)) {
      return !selectedIds.includes(id) || remove.isAllowed
    }

    return (
      selectedIds.includes(id) ||
      (add.isAllowed &&
        !featuresLoading &&
        !featuresError &&
        features.some((item) => item.id === id))
    )
  }

  function toggle(id) {
    if (busyRef.current || !canToggle(id)) return

    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id],
    )

    setError(null)
    setNotice(null)
  }

  async function submit() {
    if (!group || busyRef.current || locked || !hasChanges || !permitted) return

    busyRef.current = true
    setIsSaving(true)
    setError(null)
    setNotice(null)

    const controller = new AbortController()
    controllerRef.current = controller

    let attempted = false

    try {
      attempted = true

      const result = await updateFeatureGroupMembers({
        featureGroupsApi,
        groupId: group.id,
        initialIds,
        selectedIds,
        canAdd: add.isAllowed,
        canRemove: remove.isAllowed,
        signal: controller.signal,
      })

      if (!mountedRef.current) return

      const nextIds = new Set(result.members.map((feature) => feature.id))

      result.pendingAdd.forEach((id) => nextIds.add(id))
      result.pendingRemove.forEach((id) => nextIds.delete(id))

      setMembers(result.members)
      setSelectedIds([...nextIds])
      setError(result.complete ? null : result.error)
      setNotice(result.complete ? 'saved' : 'partial')
    } catch (cause) {
      if (mountedRef.current) {
        setError(cause)

        if (cause.code === 'FEATURE_GROUP_MEMBERS_UNCONFIRMED') {
          setReady(false)
        }
      }
    } finally {
      busyRef.current = false

      if (mountedRef.current) {
        setIsSaving(false)

        if (attempted) onChanged()
      }
    }
  }

  return {
    group,
    isLoading,
    isSaving,
    error,
    notice,
    locked,
    search,
    selectedIds,
    addedCount: added.length,
    removedCount: removed.length,
    canEdit,
    canAdd: add.isAllowed,
    canRemove: remove.isAllowed,
    permissionError: add.error || remove.error,
    featuresError,
    featuresLoading,
    canSave: !locked && permissionsReady && hasChanges && permitted,

    items: options.filter((feature) =>
      [feature.name, feature.fullName].some((value) =>
        value.toLowerCase().includes(query),
      ),
    ),

    changeSearch: setSearch,
    canToggle,
    toggle,
    open,
    close,
    reload: () => group && load(group),
    submit,
  }
}
