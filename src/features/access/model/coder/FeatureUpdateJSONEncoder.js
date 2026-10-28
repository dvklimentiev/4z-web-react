import FeatureIdJSONEncoder from './FeatureIdJSONEncoder'
import FeatureJSONEncoder from './FeatureJSONEncoder'

export default class FeatureUpdateJSONEncoder {
  static default({ id, name, fullName = '', description = '' } = {}) {
    return {
      ...FeatureIdJSONEncoder.default(id),
      ...FeatureJSONEncoder.default({
        name,
        fullName,
        description,
      }),
    }
  }
}
