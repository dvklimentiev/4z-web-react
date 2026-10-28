import FeatureUpdateJSONEncoder from '../coder/FeatureUpdateJSONEncoder'

export default async function updateFeatureDetails({
  featuresApi,
  feature,
  values,
  signal,
}) {
  const request = FeatureUpdateJSONEncoder.default({
    ...values,
    id: feature.id,
    name: feature.name,
  })

  signal?.throwIfAborted()

  const before = await featuresApi.get(feature.id)

  signal?.throwIfAborted()

  if (before.id !== feature.id || before.name !== feature.name) {
    throw Object.assign(new Error(), {
      code: 'FEATURE_UPDATE_UNCONFIRMED',
    })
  }

  if (
    before.fullName !== feature.fullName ||
    before.description !== feature.description
  ) {
    return {
      feature: before,
      confirmed: false,
      conflict: true,
    }
  }

  let requestError = null

  try {
    await featuresApi.update(request)
  } catch (error) {
    requestError = error
  }

  signal?.throwIfAborted()

  let actual

  try {
    actual = await featuresApi.get(feature.id)
  } catch (cause) {
    throw Object.assign(new Error(), {
      code: 'FEATURE_UPDATE_UNCONFIRMED',
      cause: requestError || cause,
    })
  }

  signal?.throwIfAborted()

  if (actual.id !== feature.id || actual.name !== feature.name) {
    throw Object.assign(new Error(), {
      code: 'FEATURE_UPDATE_UNCONFIRMED',
    })
  }

  return {
    feature: actual,
    confirmed:
      actual.fullName === (request.fullName ?? '') &&
      actual.description === (request.description ?? ''),
    conflict: false,
    error: requestError,
  }
}
