import { useCallback, useRef } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import Loader from '../../../../../shared/ui/loader/Loader'
import DatasetDetail from '../../detail/ui/DatasetDetail'
import ArchiveSidebar from '../../list/ui/ArchiveSidebar'
import ArchiveExplorerOverlays from './ArchiveExplorerOverlays'
import useArchiveExplorer from './useArchiveExplorer'
import useArchiveHotkeys from './useArchiveHotkeys'
import useArchiveSidebarResize from './useArchiveSidebarResize'
import '../../../archive.css'
import archiveStateIcon from '../../../../../assets/archive/empty-state.png'
import { useTranslation } from '../../../../../shared/lib/localization'

function confirmDatasetRemoval(dataset, t) {
  if (typeof window === 'undefined') {
    return false
  }

  const name = dataset?.name || t('archive.sidebar.untitled')

  return window.confirm(
    t('archive.confirmations.removeWithChildren', {
      name,
    }),
  )
}

export default function ArchiveExplorer({ unitId, userId }) {
  const { t } = useTranslation()
  const pageRef = useRef(null)

  const confirmRemove = useCallback(
    (dataset) => confirmDatasetRemoval(dataset, t),
    [t],
  )

  const { state, presenter, archiveManager } = useArchiveExplorer({
    connector: ajwsx,
    unitId,
    userId,
    confirmRemove,
  })

  const detailErrorKeys = {
    detailLoad: 'archive.errors.detailLoad',
    create: 'archive.errors.create',
    remove: 'archive.errors.remove',
    datasetRequired: 'archive.errors.datasetRequired',
    update: 'archive.errors.update',
  }

  const detailErrorText =
    state.detailError?.message ||
    t(detailErrorKeys[state.detailError?.code] || 'archive.errors.detailLoad')

  const handleDatasetChange = useCallback(
    (dataset) => presenter.synchronizeSelectedDataset(dataset),
    [presenter],
  )

  useArchiveSidebarResize({
    pageRef,
    presenter,
    isResizing: state.isSidebarResizing,
  })

  useArchiveHotkeys({
    presenter,
    selectedDataset: state.selectedDataset,
    isBlocked:
      state.isCreateOpen || state.isProfileOpen || Boolean(state.contextMenu),
  })

  let detailContent

  if (state.selectedDataset) {
    detailContent = (
      <DatasetDetail
        key={state.selectedDataset.id}
        dataset={state.selectedDataset}
        archiveManager={archiveManager}
        error={state.detailError ? detailErrorText : ''}
        unitId={unitId}
        onBack={() => presenter.closeDetail()}
        onEdit={() => presenter.openProfile()}
        onUpdate={(profile) => presenter.updateSelectedProfile(profile)}
        onDatasetChange={handleDatasetChange}
      />
    )
  } else if (state.isDetailLoading) {
    detailContent = <Loader className="archive-empty-state" />
  } else {
    detailContent = (
      <div className="archive-empty-state">
        <img src={archiveStateIcon} alt="" />
        <p>
          {state.detailError
            ? detailErrorText
            : t('archive.emptyState.selectFromList')}
        </p>
      </div>
    )
  }

  return (
    <section
      ref={pageRef}
      className={`archive-page ${
        state.isSidebarResizing ? 'archive-page--resizing' : ''
      }`}
      style={{
        '--archive-sidebar-width': `${state.sidebarWidth}px`,
      }}
    >
      <ArchiveSidebar
        items={state.items}
        search={state.search}
        selectedId={state.selectedId}
        openIds={state.openIds}
        isLoading={state.isListLoading}
        error={state.listError}
        onSearch={(value) => presenter.changeSearch(value)}
        onToggle={(id) => presenter.toggleOpenId(id)}
        onSelect={(item) => presenter.selectDataset(item)}
        onContextMenu={(event, item) => presenter.openContextMenu(event, item)}
        onResizeStart={() => presenter.startSidebarResizing()}
      />

      {detailContent}

      <ArchiveExplorerOverlays state={state} presenter={presenter} />
    </section>
  )
}
