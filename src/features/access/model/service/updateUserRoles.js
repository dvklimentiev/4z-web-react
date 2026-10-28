import UserIdJSONEncoder from '../coder/UserIdJSONEncoder'
import RoleIdJSONEncoder from '../coder/RoleIdJSONEncoder'

export default async function updateUserRoles({
  rolesApi,
  userId,
  previousRoleIds,
  nextRoleIds,
  canAssign,
  canUnassign,
}) {
  UserIdJSONEncoder.default(userId)

  const previous = new Set(previousRoleIds)
  const next = new Set(nextRoleIds)

  for (const id of [...previous, ...next]) {
    RoleIdJSONEncoder.default(id)
  }

  const added = [...next].filter((id) => !previous.has(id))
  const removed = [...previous].filter((id) => !next.has(id))

  if ((added.length && !canAssign) || (removed.length && !canUnassign)) {
    const error = new Error()
    error.code = 1410
    throw error
  }

  let requestError = null

  try {
    const current = new Set(
      (await rolesApi.forUser(userId)).map((role) => role.id),
    )

    for (const roleId of added) {
      if (!current.has(roleId)) {
        await rolesApi.assign({ userId, roleId })
      }
    }

    for (const roleId of removed) {
      if (current.has(roleId)) {
        await rolesApi.unassign({ userId, roleId })
      }
    }
  } catch (error) {
    requestError = error
  }

  let roles

  try {
    roles = await rolesApi.forUser(userId)
  } catch (cause) {
    const error = new Error()
    error.code = 'USER_ROLES_UNCONFIRMED'
    error.cause = requestError || cause
    throw error
  }

  const actual = new Set(roles.map((role) => role.id))

  return {
    roles,
    error: requestError,
    confirmed:
      added.every((id) => actual.has(id)) &&
      removed.every((id) => !actual.has(id)),
  }
}
