import RoleUpdateJSONEncoder from '../coder/RoleUpdateJSONEncoder'

export default async function updateRoleDetails({
  rolesApi,
  role,
  values,
  signal,
}) {
  const request = RoleUpdateJSONEncoder.default({
    ...values,
    id: role.id,
  })

  signal?.throwIfAborted()

  const before = await rolesApi.get(role.id)

  signal?.throwIfAborted()

  if (before.id !== role.id || before.unit !== role.unit) {
    throw Object.assign(new Error(), {
      code: 'ROLE_UPDATE_UNCONFIRMED',
    })
  }

  if (before.name !== role.name || before.description !== role.description) {
    return {
      role: before,
      confirmed: false,
      conflict: true,
    }
  }

  let requestError = null

  try {
    await rolesApi.update(request)
  } catch (error) {
    requestError = error
  }

  signal?.throwIfAborted()

  let actual

  try {
    actual = await rolesApi.get(role.id)
  } catch (cause) {
    throw Object.assign(new Error(), {
      code: 'ROLE_UPDATE_UNCONFIRMED',
      cause: requestError || cause,
    })
  }

  signal?.throwIfAborted()

  if (actual.id !== role.id || actual.unit !== role.unit) {
    throw Object.assign(new Error(), {
      code: 'ROLE_UPDATE_UNCONFIRMED',
    })
  }

  return {
    role: actual,
    confirmed:
      actual.name === request.name &&
      actual.description === (request.description ?? ''),
    conflict: false,
    error: requestError,
  }
}
