import FeatureGroupIdJSONEncoder from '../coder/FeatureGroupIdJSONEncoder'
import FeatureGroupMembershipJSONEncoder from '../coder/FeatureGroupMembershipJSONEncoder'
import assignFeatureGroups from './assignFeatureGroups'

export default async function assignGroupFeatures({
  featuresApi,
  featureGroupsApi,
  groupId,
  featureIds,
  confirmedFeatureIds = [],
  signal,
}) {
  FeatureGroupIdJSONEncoder.default(groupId)

  const ids = [...new Set(featureIds)]

  for (const featureId of ids) {
    FeatureGroupMembershipJSONEncoder.default({
      featureId,
      groupId,
    })
  }

  const confirmed = new Set(
    confirmedFeatureIds.filter((id) => ids.includes(id)),
  )

  let assignmentError = null

  for (const featureId of ids) {
    signal?.throwIfAborted()

    if (confirmed.has(featureId)) continue

    const result = await assignFeatureGroups({
      featuresApi,
      featureGroupsApi,
      featureId,
      groupIds: [groupId],
      signal,
    })

    if (!result.complete) {
      assignmentError = result.error
      break
    }

    confirmed.add(featureId)
  }

  signal?.throwIfAborted()

  return {
    groupId,
    featureIds: ids,
    confirmedFeatureIds: [...confirmed],
    remainingFeatureIds: ids.filter((id) => !confirmed.has(id)),
    complete: confirmed.size === ids.length,
    error: assignmentError,
  }
}
