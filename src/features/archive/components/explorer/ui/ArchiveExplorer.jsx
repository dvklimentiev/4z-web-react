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

function confirmDatasetRemoval(dataset) {
  if (typeof window === 'undefined') {
    return false
  }

  const name = dataset?.name || 'Без названия'

  return window.confirm(
    `Удалить набор данных «${name}» и все его дочерние элементы?`,
  )
}

export default function ArchiveExplorer({ unitId, userId }) {
  const pageRef = useRef(null)

  const { state, presenter, archiveManager } = useArchiveExplorer({
    connector: ajwsx,
    unitId,
    userId,
    confirmRemove: confirmDatasetRemoval,
  })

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
        dataset={state.selectedDataset}
        archiveManager={archiveManager}
        error={state.detailError}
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
        <p>{state.detailError || 'Выберите набор данных из списка'}</p>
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
