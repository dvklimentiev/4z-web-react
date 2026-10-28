import PermissionCheckJSONEncoder from './PermissionCheckJSONEncoder'
import UserIdJSONEncoder from './UserIdJSONEncoder'

export default class PermissionUserCheckJSONEncoder {
  static default({ userId, featureName } = {}) {
    return {
      ...UserIdJSONEncoder.default(userId),
      ...PermissionCheckJSONEncoder.default({ featureName }),
    }
  }
}
