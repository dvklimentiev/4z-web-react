import { useEffect, useRef } from 'react'
import 'Legacy/prototypeExtensions.js'
import UISchemeSettings from 'UI/scheme/SchemeSettings/index.js'
import { useTranslation } from '../../../../../shared/lib/localization'
import equipmentSchemesTreeIcon from '../../../../../assets/schemes/tree-root.png'
import schemesTreeIcon from '../../../../../assets/schemes/tree-item.png'

export default function SchemeInfoPanel({ scheme, onUpdate, onResizeStart }) {
  const { locale } = useTranslation()
  const hostRef = useRef(null)
  const panelRef = useRef(null)
  const onUpdateRef = useRef(onUpdate)

  useEffect(() => {
    onUpdateRef.current = onUpdate
  }, [onUpdate])

  useEffect(() => {
    const host = hostRef.current

    const panel = new UISchemeSettings()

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
  }, [locale])

  useEffect(() => {
    panelRef.current?.setData(scheme)
  }, [scheme])

  const isRootItem = scheme.parent == null
  const infoIcon = isRootItem ? equipmentSchemesTreeIcon : schemesTreeIcon

  return (
    <aside
      className="scheme-info-panel"
      style={{ '--scheme-info-icon': `url(${infoIcon})` }}
    >
      <div className="scheme-info-panel__resizer" onMouseDown={onResizeStart} />
      <div ref={hostRef} className="scheme-info-panel__content" />
    </aside>
  )
}
