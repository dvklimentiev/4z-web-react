import Equipment from '../data/Equipment'

function numberOrNull(value) {
  const number = Number(value)

  return Number.isFinite(number) ? number : null
}

export default class EquipmentJSONDecoder {
  static parse(data) {
    const equipment = new Equipment()

    equipment.id = numberOrNull(data?.id)
    equipment.uid = data?.uid ?? data?.uin ?? null
    equipment.unitId = numberOrNull(data?.unit?.id ?? data?.unit)
    equipment.unitName = data?.units_name ?? data?.unit?.name ?? ''
    equipment.modelId = numberOrNull(data?.model_id)
    equipment.modelName = data?.model_name ?? ''
    equipment.name = data?.name ?? ''
    equipment.kind = data?.kind ?? null
    equipment.isPortable = Boolean(data?.is_portable)
    equipment.location = data?.location ?? ''
    equipment.dateMade = data?.date_made ?? null
    equipment.dateDistributed = data?.date_distrib ?? null
    equipment.dateActivated = data?.date_activate ?? null
    equipment.enabled = Boolean(data?.enable)
    equipment.description = data?.description ?? ''
    equipment.docs = data?.docs ?? ''
    equipment.deleted = Boolean(data?.deleted)
    equipment.errors = Number(data?.errors ?? 0)
    equipment.ownerId = numberOrNull(data?.owner)
    equipment.permission = data?.permission ?? null
    equipment.schemaId = numberOrNull(data?.schema)
    equipment.operatingTime =
      data?.timeOperating ?? data?.time_operating ?? null

    return equipment
  }
}
