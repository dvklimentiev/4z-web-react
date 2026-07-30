import Scheme from '../data/Scheme'

export default class SchemeJSONEncoder {
  static default(scheme) {
    if (!(scheme instanceof Scheme)) {
      throw new Error('Scheme must be a Scheme.')
    }

    return {
      id: scheme.id,
      parent: scheme.parent,
      unit: scheme.unit,
      name: scheme.name,
      description: scheme.description,
      author: scheme.author,
      data: JSON.stringify(scheme.data ?? { nodes: [] }),
      proxy: JSON.stringify(scheme.proxy ?? {}),
    }
  }
}
