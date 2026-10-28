import FeatureIdJSONEncoder from './FeatureIdJSONEncoder'

export default class FeatureGroupMembershipJSONEncoder {
  static default({ featureId, groupId } = {}) {
    const feature = FeatureIdJSONEncoder.default(featureId)

    if (!Number.isSafeInteger(groupId) || groupId <= 0) {
      throw new Error('Некорректный идентификатор группы действий')
    }

    return {
      featureId: feature.id,
      groupId,
    }
  }
}
