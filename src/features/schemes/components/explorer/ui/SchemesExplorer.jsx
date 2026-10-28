import { useLayoutEffect, useRef } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import SchemesExplorerOverlays from './SchemesExplorerOverlays'
import SchemesSidebar from '../../list/ui/SchemesSidebar'
import SchemeEditorContainer from '../../editor/ui/SchemeEditorContainer'
import useSchemesExplorer from './useSchemesExplorer'
import useSchemesSidebarResize from './useSchemesSidebarResize'
import SchemeDetailContent from '../../detail/ui/SchemeDetailContent'
import useSchemesHotkeys from './useSchemesHotkeys'
import useSchemesPermissionsViewModel from '../../../viewmodel/useSchemesPermissionsViewModel'
import './schemes.css'

export default function SchemesExplorer({
  unitId,
  userId,
  initialSchemeId = null,
  schemeWidget = null,
}) {
  const pageRef = useRef(null)

  const permissions = useSchemesPermissionsViewModel({
    connector: ajwsx,
    userId,
    unitId,
  })

  const { presenter, schemesManager, state } = useSchemesExplorer({
    connector: ajwsx,
    unitId,
    userId,
    initialSchemeId,
  })

  useLayoutEffect(() => {
    return () => presenter.setPermissions()
  }, [presenter])

  useLayoutEffect(() => {
    presenter.setPermissions({
      canCreate: permissions.canCreate,
      canUpdate: permissions.canUpdate,
      canRemove: permissions.canRemove,
    })
  }, [
    presenter,
    permissions.canCreate,
    permissions.canUpdate,
    permissions.canRemove,
  ])

  useSchemesSidebarResize({
    pageRef,
    presenter,
    isResizing: state.isSidebarResizing,
  })

  useSchemesHotkeys({
    items: state.items,
    search: state.search,
    selectedId: state.selectedId,
    selectedScheme: state.selectedScheme,
    presenter,
    permissions,
  })

  return (
    <section
      ref={pageRef}
      className={`schemes-page ${
        state.isSidebarResizing ? 'schemes-page--resizing' : ''
      }`}
      style={{
        '--schemes-sidebar-width': `${state.sidebarWidth}px`,
      }}
    >
      <SchemesSidebar
        items={state.items}
        search={state.search}
        selectedId={state.selectedId}
        openIds={state.openIds}
        isLoading={state.isListLoading}
        error={state.listError}
        onSearch={(value) => presenter.changeSearch(value)}
        onToggle={(id) => presenter.toggleOpenId(id)}
        onSelect={(item) => presenter.selectScheme(item)}
        onContextMenu={(event, item) => presenter.openContextMenu(event, item)}
        onResizeStart={() => presenter.startSidebarResizing()}
      />

      <SchemeDetailContent
        canUpdate={permissions.canUpdate}
        scheme={state.selectedScheme}
        schemesManager={schemesManager}
        isLoading={state.isDetailLoading}
        error={state.detailError}
        onBack={() => presenter.closeDetail()}
        onEdit={() => presenter.openEditor()}
        onUpdate={(profile) => presenter.updateProfile(profile)}
      />

      <SchemeEditorContainer
        scheme={permissions.canUpdate ? state.editorScheme : null}
        unitId={unitId}
        onClose={() => presenter.closeEditor()}
        onSave={(model) => presenter.saveModel(model)}
        onProxyChange={(proxy) => presenter.updateEditorProxy(proxy)}
      />

      <SchemesExplorerOverlays
        state={state}
        presenter={presenter}
        schemeWidget={schemeWidget}
        permissions={permissions}
      />
    </section>
  )
}
