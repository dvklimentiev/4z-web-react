import RoleIdJSONEncoder from './RoleIdJSONEncoder'
import RoleJSONEncoder from './RoleJSONEncoder'

export default class RoleUpdateJSONEncoder {
  static default({ id, name, description = '' } = {}) {
    const identifier = RoleIdJSONEncoder.default(id)
    const role = RoleJSONEncoder.default({ name, description })

    if (role.name.length > 255) {
      throw new Error('Название роли не должно превышать 255 символов')
    }

    return { ...identifier, ...role }
  }
}
