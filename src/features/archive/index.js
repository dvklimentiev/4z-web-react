import ArchiveManager from './model/manager'
import ArchiveRemoteAPI from './model/remoteAPI'

export { default as Dataset } from './model/data/Dataset'
export { default as DatasetProxy } from './model/data/DatasetProxy'
export { default as DatasetSummary } from './model/data/DatasetSummary'
export { default as DatasetsFilter } from './model/filter/DatasetsFilter'

export { default as ArchiveExplorer } from './components/explorer/ui/ArchiveExplorer'

export { ArchiveManager, ArchiveRemoteAPI }

export function createArchiveManager(connector) {
  return new ArchiveManager(new ArchiveRemoteAPI(connector))
}
