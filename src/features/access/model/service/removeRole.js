export default async function removeRole({ rolesApi, role, signal }) {
  signal?.throwIfAborted()

  let before

  try {
    before = await rolesApi.get(role.id)
  } catch (error) {
    if (error.code === 1404) return { removed: true }
    throw error
  }

  signal?.throwIfAborted()

  if (before.id !== role.id || before.unit !== role.unit) {
    throw Object.assign(new Error(), {
      code: 'ROLE_REMOVE_UNCONFIRMED',
    })
  }

  if (before.name !== role.name || before.description !== role.description) {
    return {
      removed: false,
      conflict: true,
      role: before,
    }
  }

  let requestError = null

  try {
    const response = await rolesApi.remove(role.id)

    if (response.affectedRows > 0) {
      return { removed: true }
    }
  } catch (error) {
    requestError = error
  }

  signal?.throwIfAborted()

  let actual

  try {
    actual = await rolesApi.get(role.id)
  } catch (error) {
    if (error.code === 1404) return { removed: true }

    throw Object.assign(new Error(), {
      code: 'ROLE_REMOVE_UNCONFIRMED',
      cause: requestError || error,
    })
  }

  signal?.throwIfAborted()

  if (actual.id !== role.id || actual.unit !== role.unit) {
    throw Object.assign(new Error(), {
      code: 'ROLE_REMOVE_UNCONFIRMED',
    })
  }

  return {
    removed: false,
    role: actual,
    error: requestError,
  }
}
