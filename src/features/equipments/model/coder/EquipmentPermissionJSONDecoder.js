import EquipmentPermission from '../data/EquipmentPermission'

function numberOrNull(value) {
  const number = Number(value)

  return Number.isFinite(number) ? number : null
}

export default class EquipmentPermissionJSONDecoder {
  static parse(data) {
    const permission = new EquipmentPermission()

    permission.id = numberOrNull(data?.id)

    permission.userId = numberOrNull(
      data?.uId ??
        data?.user?.id ??
        data?.user ??
        data?.user_id ??
        data?.userid ??
        data?.userId,
    )

    permission.equipmentId = numberOrNull(
      data?.equipment?.id ??
        data?.equipment ??
        data?.equipment_id ??
        data?.equipmentId,
    )

    return permission
  }
}
