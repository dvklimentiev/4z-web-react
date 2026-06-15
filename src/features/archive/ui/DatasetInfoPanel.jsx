import { useEffect, useRef } from 'react'
import 'Legacy/prototypeExtensions.js'
import UIArchiveSettings from 'UI/archive/ArchiveSettings/index.js'
import Preferences from 'Lib/preferences/index.js'

export default function DatasetInfoPanel({ dataset, onUpdate, onResizeStart }) {
  const hostRef = useRef(null)
  const panelRef = useRef(null)
  const onUpdateRef = useRef(onUpdate)

  useEffect(() => {
    onUpdateRef.current = onUpdate
  }, [onUpdate])

  useEffect(() => {
    const host = hostRef.current

    Preferences.G_LOC = 'ru'

    const panel = new UIArchiveSettings()

    panel.on('update', (event) => {
      if (event?.attr) {
        onUpdateRef.current?.(event.attr)
      }
    })

    panelRef.current = panel
    host.replaceChildren(panel.element)

    return () => {
      host.replaceChildren()
      panelRef.current = null
    }
  }, [])

  useEffect(() => {
    panelRef.current?.setData(dataset)
  }, [dataset])

  return (
    <aside className="dataset-info-panel">
      <div
        className="dataset-info-panel__resizer"
        onMouseDown={onResizeStart}
      />

      <div ref={hostRef} className="dataset-info-panel__content" />
    </aside>
  )
}
