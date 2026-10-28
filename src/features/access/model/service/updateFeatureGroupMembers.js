import FeatureGroupIdJSONEncoder from '../coder/FeatureGroupIdJSONEncoder'
import FeatureGroupMembershipJSONEncoder from '../coder/FeatureGroupMembershipJSONEncoder'

export default async function updateFeatureGroupMembers({
  featureGroupsApi,
  groupId,
  initialIds,
  selectedIds,
  canAdd,
  canRemove,
  signal,
}) {
  FeatureGroupIdJSONEncoder.default(groupId)

  function validate(ids) {
    return new Set(
      ids.map(
        (featureId) =>
          FeatureGroupMembershipJSONEncoder.default({ featureId, groupId })
            .featureId,
      ),
    )
  }

  const initial = validate(initialIds)
  const selected = validate(selectedIds)
  const added = [...selected].filter((id) => !initial.has(id))
  const removed = [...initial].filter((id) => !selected.has(id))

  if ((added.length && !canAdd) || (removed.length && !canRemove)) {
    throw Object.assign(new Error(), { code: 1410 })
  }

  signal?.throwIfAborted()

  const before = await featureGroupsApi.features(groupId)

  signal?.throwIfAborted()

  const existing = new Set(before.map((feature) => feature.id))
  const operations = [
    ...added.filter((id) => !existing.has(id)).map((id) => ['add', id]),
    ...removed.filter((id) => existing.has(id)).map((id) => ['removeFrom', id]),
  ]

  let error = null

  for (const [method, featureId] of operations) {
    signal?.throwIfAborted()

    try {
      await featureGroupsApi[method]({ featureId, groupId })
    } catch (cause) {
      error = cause
      break
    }
  }

  signal?.throwIfAborted()

  let members

  try {
    members = operations.length
      ? await featureGroupsApi.features(groupId)
      : before
  } catch (cause) {
    throw Object.assign(new Error(), {
      code: 'FEATURE_GROUP_MEMBERS_UNCONFIRMED',
      cause: error || cause,
    })
  }

  signal?.throwIfAborted()

  const actualIds = new Set(members.map((feature) => feature.id))
  const pendingAdd = added.filter((id) => !actualIds.has(id))
  const pendingRemove = removed.filter((id) => actualIds.has(id))

  return {
    members,
    pendingAdd,
    pendingRemove,
    complete: pendingAdd.length === 0 && pendingRemove.length === 0,
    error,
  }
}
