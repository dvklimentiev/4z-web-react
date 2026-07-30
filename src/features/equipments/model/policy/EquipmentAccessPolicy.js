import EquipmentPermission from '../data/EquipmentPermission'

export default class EquipmentAccessPolicy {
  constructor(userId) {
    const normalizedUserId = Number(userId)

    if (!Number.isFinite(normalizedUserId) || normalizedUserId <= 0) {
      throw new Error('Invalid user id.')
    }

    this.userId = normalizedUserId

    Object.seal(this)
  }

  canView(permissions) {
    if (!Array.isArray(permissions)) {
      throw new Error('Equipment permissions must be an array.')
    }

    const hasInvalidPermission = permissions.some(
      (permission) => !(permission instanceof EquipmentPermission),
    )

    if (hasInvalidPermission) {
      throw new Error('Invalid equipment permission type.')
    }

    return permissions.some((permission) => permission.userId === this.userId)
  }
}
