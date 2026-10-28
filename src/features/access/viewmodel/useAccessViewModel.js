import { useState } from 'react'
import useRolesViewModel from './useRolesViewModel'
import useFeaturesViewModel from './useFeaturesViewModel'
import useRulesViewModel from './useRulesViewModel'

export default function useAccessViewModel({
  rolesApi,
  rulesApi,
  featuresApi,
  featureGroupsApi,
  permissionsApi,
  usersDirectoryApi,
}) {
  const [activeTab, setActiveTab] = useState('roles')

  const features = useFeaturesViewModel({
    featuresApi,
    featureGroupsApi,
    permissionsApi,
  })

  const roles = useRolesViewModel({
    rolesApi,
    rulesApi,
    permissionsApi,
    featuresViewModel: features,
  })

  const rules = useRulesViewModel({
    rulesApi,
    permissionsApi,
    rolesApi,
    usersDirectoryApi,
    featuresViewModel: features,
    enabled: activeTab === 'rules',
  })

  function changeTab(tab) {
    if (!['roles', 'features', 'rules'].includes(tab)) return

    setActiveTab(tab)
  }

  return {
    activeTab,
    changeTab,
    roles,
    features,
    rules,
  }
}
