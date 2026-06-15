import GRes from 'GRes'

import { Base64 } from "@/helpers/utils/index.js"
import { GMain } from "../../helpers/ui/index.js"

export default class Device {
  setDeviceToken(token) {
    localStorage.setItem(GRes.G.device_local_token, Base64.encode(token))
  }

  get token() {
    let deviceToken = Base64.decode(localStorage.getItem(GRes.G.device_local_token))
    if (!deviceToken) {
      deviceToken = GMain.uniqid(null, 6)
      this.setDeviceToken(deviceToken)
    }
    return deviceToken
  }
}
