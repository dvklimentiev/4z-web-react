import FeatureGroupMembershipJSONEncoder from '../coder/FeatureGroupMembershipJSONEncoder'

export default async function assignFeatureGroups({
  featuresApi,
  featureGroupsApi,
  featureId,
  groupIds,
  confirmedGroupIds = [],
  signal,
}) {
  const ids = [...new Set(groupIds)]

  const requests = ids.map((groupId) =>
    FeatureGroupMembershipJSONEncoder.default({
      featureId,
      groupId,
    }),
  )

  const confirmed = new Set(
    confirmedGroupIds.filter((groupId) => ids.includes(groupId)),
  )

  let assignmentError = null

  for (const request of requests) {
    signal?.throwIfAborted()

    if (confirmed.has(request.groupId)) continue

    try {
      await featureGroupsApi.add(request)
      confirmed.add(request.groupId)
    } catch (error) {
      assignmentError = error

      try {
        const actual = await featuresApi.findAll(
          { groupId: request.groupId },
          { signal },
        )

        signal?.throwIfAborted()

        if (actual.some((feature) => feature.id === featureId)) {
          confirmed.add(request.groupId)
          continue
        }
      } catch (verificationError) {
        assignmentError = verificationError
      }

      signal?.throwIfAborted()
      break
    }
  }

  signal?.throwIfAborted()

  return {
    featureId,
    groupIds: ids,
    confirmedGroupIds: [...confirmed],
    remainingGroupIds: ids.filter((id) => !confirmed.has(id)),
    complete: confirmed.size === ids.length,
    error: assignmentError,
  }
}
