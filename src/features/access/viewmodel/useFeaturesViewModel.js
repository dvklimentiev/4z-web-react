import { useState } from 'react'
import useAccessListQuery from './useAccessListQuery'
import useAccessDirectoryViewModel from './useAccessDirectoryViewModel'
import useFeatureEditViewModel from './useFeatureEditViewModel'
import useFeatureGroupCreateViewModel from './useFeatureGroupCreateViewModel'
import useFeatureGroupEditViewModel from './useFeatureGroupEditViewModel'

export default function useFeaturesViewModel({
  featuresApi,
  featureGroupsApi,
  permissionsApi,
}) {
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [groupId, setGroupId] = useState(null)
  const [revision, setRevision] = useState(0)

  const catalog = useAccessDirectoryViewModel('features')
  const groupOptions = useAccessDirectoryViewModel('featureGroups')

  const edit = useFeatureEditViewModel({
    featuresApi,
    permissionsApi,
    revision,
    onChanged: reload,
  })

  const groupCreate = useFeatureGroupCreateViewModel({
    featuresApi,
    featureGroupsApi,
    permissionsApi,
    features: catalog.items,
    featuresLoading: catalog.isLoading,
    featuresError: catalog.error,
    revision,
    onChanged: reload,
  })

  const groupEdit = useFeatureGroupEditViewModel({
    featureGroupsApi,
    permissionsApi,
    features: catalog.items,
    featuresLoading: catalog.isLoading,
    featuresError: catalog.error,
    onChanged: reload,
  })

  const groups = groupOptions.items
  const selectedGroup = groups.find((group) => group.id === groupId)

  const members = useAccessListQuery({
    api: featuresApi,
    filter: { groupId },
    revision,
    enabled:
      groupId !== null &&
      Boolean(selectedGroup) &&
      !catalog.isLoading &&
      !catalog.error,
  })

  const selectionError =
    groupId !== null && !groupOptions.isLoading
      ? groupOptions.error ||
        (!selectedGroup ? { code: 'FEATURE_GROUP_UNAVAILABLE' } : null)
      : null

  const source = groupId === null ? catalog.items : members.items
  const query = search.toLowerCase()

  function reload() {
    setRevision((current) => current + 1)

    return Promise.allSettled([catalog.reload(), groupOptions.reload()])
  }

  function changeGroup(value) {
    if (value === '') {
      setGroupId(null)
      return
    }

    const id = Number(value)

    if (groups.some((group) => group.id === id)) {
      setGroupId(id)
    }
  }

  function resetFilters() {
    setSearchInput('')
    setSearch('')
    setGroupId(null)
  }

  return {
    groupCreate,
    groupEdit,
    edit,
    featuresApi,
    featureGroupsApi,
    permissionsApi,
    revision,
    allFeatures: catalog.items,
    isLoading: catalog.isLoading,
    error: catalog.error,

    features: source.filter((feature) =>
      [feature.name, feature.fullName].some((value) =>
        value.toLowerCase().includes(query),
      ),
    ),

    listLoading:
      catalog.isLoading ||
      (groupId !== null && (groupOptions.isLoading || members.isLoading)),

    listError: catalog.error || selectionError || members.error,

    groups,
    groupId,
    selectedGroup,
    groupsLoading: groupOptions.isLoading,
    groupsError: groupOptions.error,

    searchInput,
    changeSearch: setSearchInput,
    applySearch: () => setSearch(searchInput.trim()),
    changeGroup,
    resetFilters,
    reload,
  }
}
