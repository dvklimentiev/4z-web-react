export default async function loadFeatureGroupMembers({
  featuresApi,
  groupIds,
  signal,
}) {
  signal?.throwIfAborted()

  const membership = new Map()
  let cursor = 0
  let failed = false

  async function worker() {
    while (cursor < groupIds.length) {
      signal?.throwIfAborted()
      if (failed) return

      const groupId = groupIds[cursor++]

      try {
        const features = await featuresApi.findAll({ groupId }, { signal })

        signal?.throwIfAborted()
        if (failed) return

        membership.set(groupId, new Set(features.map((feature) => feature.id)))
      } catch (error) {
        failed = true
        throw error
      }
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(4, groupIds.length) }, () => worker()),
  )

  signal?.throwIfAborted()

  return membership
}
