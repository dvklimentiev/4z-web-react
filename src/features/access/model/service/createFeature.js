import FeatureJSONEncoder from '../coder/FeatureJSONEncoder'

export default async function createFeature({ featuresApi, values, signal }) {
  const request = FeatureJSONEncoder.default(values)

  signal?.throwIfAborted()

  const matches = await featuresApi.findAll(
    { search: request.name },
    { signal },
  )

  signal?.throwIfAborted()

  if (matches.some((feature) => feature.name === request.name)) {
    throw Object.assign(new Error(), {
      code: 'FEATURE_NAME_EXISTS',
    })
  }

  try {
    return await featuresApi.create(request)
  } catch (cause) {
    if ([1401, 1409, 1410].includes(cause.code)) {
      throw cause
    }

    throw Object.assign(new Error(), {
      code: 'FEATURE_CREATE_UNCONFIRMED',
      cause,
    })
  }
}
