import MalfunctionsManager from './model/manager'
import MalfunctionsRemoteAPI from './model/remoteAPI'

export { default as Malfunction } from './model/data/Malfunction'
export { default as MalfunctionFilter } from './model/filter/MalfunctionFilter'

export { MalfunctionsManager, MalfunctionsRemoteAPI }

export function createMalfunctionsManager(connector) {
  return new MalfunctionsManager(new MalfunctionsRemoteAPI(connector))
}
