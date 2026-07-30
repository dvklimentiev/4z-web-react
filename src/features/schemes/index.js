import SchemesManager from './model/manager'
import SchemesRemoteAPI from './model/remoteAPI'

export { default as Scheme } from './model/data/Scheme'
export { default as SchemeSummary } from './model/data/SchemeSummary'
export { default as SchemesFilter } from './model/filter/SchemesFilter'
export { default as SchemesExplorer } from './components/explorer/ui/SchemesExplorer'

export { SchemesManager, SchemesRemoteAPI }

export function createSchemesManager(connector) {
  return new SchemesManager(new SchemesRemoteAPI(connector))
}
