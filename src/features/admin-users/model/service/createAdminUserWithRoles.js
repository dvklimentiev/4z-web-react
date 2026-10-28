import RoleIdJSONEncoder from '../../../access/model/coder/RoleIdJSONEncoder'
import updateUserRoles from '../../../access/model/service/updateUserRoles'

export default async function createAdminUserWithRoles({
  createUser,
  rolesApi,
  data,
  roleIds = [],
  canAssign = false,
}) {
  const selected = [...new Set(roleIds)]

  for (const id of selected) {
    RoleIdJSONEncoder.default(id)
  }

  if (selected.length && !canAssign) {
    const error = new Error()
    error.code = 1410
    throw error
  }

  const response = await createUser({
    ...data,
    admin: false,
  })

  if (response.state === false || response.responseData?.state === false) {
    const error = new Error()
    error.code = 'adminUserCreateNotPersisted'
    throw error
  }

  const userId = Number(response.insertId ?? response.responseData?.insertId)

  if (!Number.isSafeInteger(userId) || userId <= 0) {
    const rolesError = new Error()
    rolesError.code = 'CREATED_USER_ID_MISSING'

    return {
      userId: null,
      rolesError,
    }
  }

  if (selected.length === 0) {
    return {
      userId,
      rolesError: null,
    }
  }

  try {
    const result = await updateUserRoles({
      rolesApi,
      userId,
      previousRoleIds: [],
      nextRoleIds: selected,
      canAssign,
      canUnassign: false,
    })

    return {
      userId,
      rolesError:
        result.error || !result.confirmed
          ? new Error('ROLE_ASSIGNMENT_PARTIAL')
          : null,
    }
  } catch (rolesError) {
    return {
      userId,
      rolesError,
    }
  }
}
