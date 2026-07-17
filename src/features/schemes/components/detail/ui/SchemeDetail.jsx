import { useEffect, useRef } from 'react'
import UIToast from 'UIKit/Toast'
import SchemeInfoPanel from './SchemeInfoPanel'
import SchemeTopBar from './SchemeTopBar'
import SchemeViewer from './SchemeViewer'
import useSchemeDetail from './useSchemeDetail'
import useSchemeDetailResize from './useSchemeDetailResize'

export default function SchemeDetail({
  scheme,
  schemesManager,
  onBack,
  onEdit,
  onUpdate,
}) {
  const detailRef = useRef(null)
  const viewerRef = useRef(null)

  const { presenter, state } = useSchemeDetail({
    schemeId: scheme.id,
    schemesManager,
  })

  useSchemeDetailResize({
    detailRef,
    presenter,
    isResizing: state.isResizing,
  })

  useEffect(() => {
    if (!state.commandError) {
      return
    }

    UIToast.show(state.commandError, UIToast.LONG, UIToast.POSITION_BOTTOM)

    presenter.clearCommandError()
  }, [presenter, state.commandError])

  return (
    <article
      ref={detailRef}
      className={`scheme-detail ${
        state.isInfoOpen ? '' : 'scheme-detail--info-hidden'
      } ${state.isResizing ? 'scheme-detail--resizing' : ''}`}
      style={{
        '--scheme-info-width': `${state.infoWidth}px`,
      }}
    >
      <section className="scheme-detail__main">
        <SchemeTopBar
          scheme={scheme}
          onBack={onBack}
          onToggleInfo={() => presenter.toggleInfo()}
          onEdit={onEdit}
          onZoomIn={() => viewerRef.current?.zoomIn()}
          onZoomOut={() => viewerRef.current?.zoomOut()}
        />

        <SchemeViewer
          ref={viewerRef}
          model={scheme.data}
          proxy={scheme.proxy}
          getCurrentValues={(ids) => presenter.getCurrentValues(ids)}
          subscribeCurrentValues={(listener) =>
            presenter.subscribeCurrentValues(listener)
          }
          onEvent={(event) => presenter.handleSchemeEvent(event, scheme)}
        />
      </section>

      <SchemeInfoPanel
        scheme={scheme}
        onUpdate={onUpdate}
        onResizeStart={(event) => {
          event.preventDefault()
          presenter.startResizing()
        }}
      />
    </article>
  )
}
