export default async function loadRoleUsers({
  roleId,
  rolesApi,
  usersDirectoryApi,
  signal,
}) {
  signal?.throwIfAborted()

  const ids = await rolesApi.users(roleId)

  signal?.throwIfAborted()

  if (ids.length === 0) {
    return { rows: [], directoryError: null }
  }

  let users = []
  let directoryError = null

  try {
    users = await usersDirectoryApi.findAll({ signal })
  } catch (error) {
    signal?.throwIfAborted()
    directoryError = error
  }

  signal?.throwIfAborted()

  const byId = new Map(users.map((user) => [user.id, user]))

  return {
    rows: ids.map((id) => ({
      id,
      name: byId.get(id)?.name || '',
      email: byId.get(id)?.email || '',
      hasDetails: byId.has(id),
    })),
    directoryError,
  }
}
