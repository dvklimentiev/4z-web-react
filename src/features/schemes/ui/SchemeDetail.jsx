import { useEffect, useRef, useState } from 'react'
import Preferences from 'Lib/preferences/index.js'
// import windowIcon from '@/assets/img/general/icon-window.png'
import SchemeInfoPanel from './SchemeInfoPanel'
import SchemeViewer from './SchemeViewer'
// import strokeBackIcon from '../../../assets/img/svg/stroke-back.svg'
import SchemeTopBar from './SchemeTopBar'
import SchemaProxy from 'Core/scheme-proxy/SchemaProxy.js'
import UIToast from 'UIKit/Toast'
import { sendSchemeCommand } from '../api/schemesApi'

function parseProxy(value) {
  if (value && typeof value === 'object') {
    return value
  }

  try {
    return JSON.parse(value || '{}')
  } catch {
    return {}
  }
}

const preferences = new Preferences()


function getInitialInfoState() {
  return preferences.getLocalPreference('dialogRightProfileShow') !== false
}

export default function SchemeDetail({ scheme, onBack, onEdit, onUpdate }) {
  
  const [isInfoOpen, setIsInfoOpen] = useState(getInitialInfoState)
  const detailRef = useRef(null)
  const [infoWidth, setInfoWidth] = useState(350)
  const [isResizing, setIsResizing] = useState(false)
  const viewerRef = useRef(null)

  useEffect(() => {
    if (!isResizing) {
      return
    }

    function handleMouseMove(event) {
      const detailRect = detailRef.current?.getBoundingClientRect()

      if (!detailRect) {
        return
      }

      const maxWidth = Math.min(600, detailRect.width * 0.4)
      const nextWidth = detailRect.right - event.clientX

      setInfoWidth(Math.max(260, Math.min(maxWidth, nextWidth)))
    }

    function handleMouseUp() {
      setIsResizing(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isResizing])

  function handleToggleInfo() {
    setIsInfoOpen((currentState) => {
      const nextState = !currentState

      preferences.setLocalPreference('dialogRightProfileShow', nextState)

      return nextState
    })
  }

  function zoomIn()  { 
    console.log('zoomIn', viewerRef.current)
    viewerRef.current?.zoomIn() 
  }
  function zoomOut () { 
    console.log('zoomOut', viewerRef.current)
    viewerRef.current?.zoomOut()
  }
  function zoom() {
    console.log('zoom', viewerRef.current)
    viewerRef.current?.zoom(1.0)
  }

  async function handleSchemeEvent(event) {
    const node = event?.target

    if (!node) {
      return
    }

    const proxy = new SchemaProxy(parseProxy(scheme.proxy))
    const nodeProxy = proxy.get(node.name)
    const command = nodeProxy?.outgoing.find((item) => item.type === event.type)

    if (!command) {
      UIToast.show(
        'Команда не назначена',
        UIToast.SHORT,
        UIToast.POSITION_BOTTOM,
      )
      return
    }

    try {
      await sendSchemeCommand({
        parameterId: command.parameterId,
        value: command.value,
      })
    } catch (error) {
      UIToast.show(error.message, UIToast.LONG, UIToast.POSITION_BOTTOM)
    }
  }

  return (
    <article
      ref={detailRef}
      className={`scheme-detail ${
        isInfoOpen ? '' : 'scheme-detail--info-hidden'
      } ${isResizing ? 'scheme-detail--resizing' : ''}`}
      style={{ '--scheme-info-width': `${infoWidth}px` }}
    >
      <section className="scheme-detail__main">
        {/* <header className="scheme-detail__header">
          <button
            className="scheme-detail__back"
            type="button"
            onClick={onClose}
            aria-label="Назад"
          >
            <img src={strokeBackIcon} alt="" />
          </button>

          <h2>{scheme.name || 'Без названия'}</h2>

          <button
            className="scheme-detail__info-toggle"
            type="button"
            onClick={handleToggleInfo}
            aria-label="Показать или скрыть информацию о схеме"
            aria-pressed={isInfoOpen}
            title="Информация о схеме"
          >
            <img src={windowIcon} alt="" />
          </button>
        </header> */}
        <SchemeTopBar
          scheme={scheme}
          onBack={onBack}
          onToggleInfo={handleToggleInfo}
          onEdit={onEdit}
          onZoomIn={zoomIn}
          onZoomOut={zoomOut}
        />
        <SchemeViewer
          ref={viewerRef}
          model={scheme.data}
          proxy={scheme.proxy}
          onEvent={handleSchemeEvent}
        />
      </section>

      <SchemeInfoPanel
        scheme={scheme}
        onUpdate={onUpdate}
        onResizeStart={(event) => {
          event.preventDefault()
          setIsResizing(true)
        }}
      />
    </article>
  )
}
