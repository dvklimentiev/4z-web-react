import { useEffect, useMemo, useRef, useSyncExternalStore } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import EquipmentDetail from '../../detail/ui/EquipmentDetail'
import Loader from '../../../../../shared/ui/loader/Loader'
import EquipmentEmptyState from '../../../ui/EquipmentEmptyState'
import EquipmentsManager from '../../../model/manager'
import EquipmentsRemoteAPI from '../../../model/remoteAPI'
import EquipmentsSidebar from '../../list/ui/EquipmentsSidebar'
import EquipmentsExplorerManager from '../model/EquipmentsExplorerManager'
import EquipmentsExplorerPresenter from '../presenter/EquipmentsExplorerPresenter'
import EquipmentsExplorerStorage from '../model/EquipmentsExplorerStorage'
import { useTranslation } from '../../../../../shared/lib/localization'
import '../../../ui/equipments.css'

export default function EquipmentsExplorer({
  unitId,
  unitName,
  userId,
  isAdmin,
  initialPartId = null,
  initialMalfunctionId = null,
}) {
  const { t } = useTranslation()

  const pageRef = useRef(null)

  const manager = useMemo(() => new EquipmentsExplorerManager(), [])

  const storage = useMemo(() => new EquipmentsExplorerStorage(), [])

  const equipmentsManager = useMemo(
    () => new EquipmentsManager(new EquipmentsRemoteAPI(ajwsx)),
    [],
  )

  const presenter = useMemo(
    () =>
      new EquipmentsExplorerPresenter({
        manager,
        equipmentsManager,
        unitId,
        userId,
        storage,
        initialPartId,
      }),
    [manager, equipmentsManager, storage, unitId, userId, initialPartId],
  )

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  const detailErrorKeys = {
    invalidItem: 'equipment.errors.invalidItem',
    detailLoad: 'equipment.errors.detailLoad',
  }

  const detailErrorText =
    state.detailError?.message ||
    t(detailErrorKeys[state.detailError?.code] || 'equipment.errors.detailLoad')

  useEffect(() => {
    presenter.initialize()
  }, [presenter])

  useEffect(() => {
    if (!state.isResizing) {
      return
    }

    function handleMouseMove(event) {
      const pageRect = pageRef.current?.getBoundingClientRect()

      if (!pageRect) {
        return
      }

      presenter.resizeSidebar(event.clientX, pageRect.left, pageRect.width)
    }

    function handleMouseUp() {
      presenter.stopResizing()
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [state.isResizing, presenter])

  return (
    <section
      ref={pageRef}
      className={`equipments-page ${
        state.isResizing ? 'equipments-page--resizing' : ''
      }`}
      style={{
        '--equipments-sidebar-width': `${state.sidebarWidth}px`,
      }}
    >
      <EquipmentsSidebar
        items={state.items}
        search={state.search}
        selected={state.selected}
        openIds={state.openIds}
        isLoading={state.isTreeLoading}
        error={state.treeError}
        onSearch={(value) => presenter.changeSearch(value)}
        onToggle={(id) => presenter.toggleOpenId(id)}
        onSelect={(item) => presenter.selectItem(item)}
        onResizeStart={() => presenter.startResizing()}
      />

      {state.isDetailLoading && <Loader className="equipment-detail-state" />}

      {!state.isDetailLoading && state.detailError && (
        <p className="equipment-detail-state">{detailErrorText}</p>
      )}

      {!state.isDetailLoading && !state.detailError && state.detail && (
        <EquipmentDetail
          key={`${state.selected?.type}:${state.detail.id}:${initialMalfunctionId ?? ''}`}
          data={state.detail}
          type={state.selected?.type}
          unitId={unitId}
          unitName={unitName}
          initialTab={initialMalfunctionId ? 'malfunctions' : null}
          initialMalfunctionId={initialMalfunctionId}
          onClose={() => presenter.closeDetail()}
          equipmentsManager={equipmentsManager}
          isAdmin={isAdmin}
        />
      )}

      {!state.isDetailLoading && !state.detailError && !state.detail && (
        <EquipmentEmptyState />
      )}
    </section>
  )
}
