import GRes from 'GRes'

export default class PlatformEndpoint {
  constructor(token) {
    let bound = this
    let ua = window.detect.parse(navigator.userAgent)
    bound.deviceToken = token || null
    bound.endpointArn = null
    bound.platform = null
    bound.device = [ua.os.family, ua.browser.name].join(", ") || null
    bound.version = GRes.App.ver || null
    Object.seal(bound)
  }
}