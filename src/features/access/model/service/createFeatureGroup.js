import FeatureGroupJSONEncoder from '../coder/FeatureGroupJSONEncoder'

export default async function createFeatureGroup({
  featureGroupsApi,
  values,
  signal,
}) {
  const request = FeatureGroupJSONEncoder.default(values)

  signal?.throwIfAborted()

  const matches = await featureGroupsApi.findAll(
    { search: request.name },
    { signal },
  )

  signal?.throwIfAborted()

  if (matches.some((group) => group.name === request.name)) {
    throw Object.assign(new Error(), {
      code: 'FEATURE_GROUP_NAME_EXISTS',
    })
  }

  try {
    return await featureGroupsApi.create(request)
  } catch (cause) {
    if ([1401, 1409, 1410].includes(cause.code)) {
      throw cause
    }

    throw Object.assign(new Error(), {
      code: 'FEATURE_GROUP_CREATE_UNCONFIRMED',
      cause,
    })
  }
}
