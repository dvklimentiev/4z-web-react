import UserIdJSONEncoder from './UserIdJSONEncoder'
import RoleIdJSONEncoder from './RoleIdJSONEncoder'

export default class RoleAssignmentJSONEncoder {
  static default({ userId, roleId } = {}) {
    const user = UserIdJSONEncoder.default(userId)
    const role = RoleIdJSONEncoder.default(roleId)

    return {
      userId: user.userId,
      roleId: role.id,
    }
  }
}
