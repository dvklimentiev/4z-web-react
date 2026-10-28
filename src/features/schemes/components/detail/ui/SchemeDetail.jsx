import { useEffect, useRef } from 'react'
import UIToast from 'UIKit/Toast'
import SchemeInfoPanel from './SchemeInfoPanel'
import SchemeTopBar from './SchemeTopBar'
import SchemeViewer from './SchemeViewer'
import useSchemeDetail from './useSchemeDetail'
import useSchemeDetailResize from './useSchemeDetailResize'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function SchemeDetail({
  canUpdate = false,
  scheme,
  schemesManager,
  onBack,
  onEdit,
  onUpdate,
}) {
  const { t } = useTranslation()
  const detailRef = useRef(null)
  const viewerRef = useRef(null)
  const { presenter, state } = useSchemeDetail({
    schemeId: scheme.id,
    schemesManager,
  })

  const zoom = state.zoom

  function handleZoomChange(value) {
    presenter.setZoom(value)
  }

  useEffect(() => {
    viewerRef.current?.zoom(zoom)
  }, [zoom, scheme.id, scheme.data, scheme.proxy])

  const commandErrorKeys = {
    commandNotAssigned: 'schemes.errors.commandNotAssigned',
    commandSend: 'schemes.errors.commandSend',
  }

  const commandErrorText =
    state.commandError?.message ||
    t(
      commandErrorKeys[state.commandError?.code] ||
        'schemes.errors.commandSend',
    )

  useSchemeDetailResize({
    detailRef,
    presenter,
    isResizing: state.isResizing,
  })

  useEffect(() => {
    if (!state.commandError) {
      return
    }

    UIToast.show(commandErrorText, UIToast.LONG, UIToast.POSITION_BOTTOM)

    presenter.clearCommandError()
  }, [commandErrorText, presenter, state.commandError])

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
          canUpdate={canUpdate}
          scheme={scheme}
          onBack={onBack}
          onToggleInfo={() => presenter.toggleInfo()}
          onEdit={onEdit}
          onZoomIn={() => handleZoomChange(zoom + 0.1)}
          onZoomOut={() => handleZoomChange(zoom - 0.1)}
          zoom={zoom}
          onZoomChange={handleZoomChange}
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
        canUpdate={canUpdate}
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
