import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'
import { accessRequest } from './accessRequest'
import PermissionCheckJSONEncoder from '../coder/PermissionCheckJSONEncoder'
import PermissionJSONDecoder from '../coder/PermissionJSONDecoder'
import PermissionUserCheckJSONEncoder from '../coder/PermissionUserCheckJSONEncoder'

export default class PermissionsApi {
  constructor(connector) {
    if (!(connector instanceof AJWSQuery)) {
      throw new Error('Для PermissionsApi требуется экземпляр AJWSQuery')
    }

    this.connector = connector
  }

  async checkUser(userId, featureName) {
    const request = PermissionUserCheckJSONEncoder.default({
      userId,
      featureName,
    })

    const data = await accessRequest(
      this.connector,
      'access.check.user',
      request,
      'Не удалось проверить право пользователя',
    )

    return PermissionJSONDecoder.parse(data)
  }

  async check(featureName) {
    const request = PermissionCheckJSONEncoder.default({
      featureName,
    })

    const data = await accessRequest(
      this.connector,
      'access.check',
      request,
      'Не удалось проверить право доступа',
    )

    return PermissionJSONDecoder.parse(data)
  }
}
