import { useLayoutEffect, useRef } from 'react'
import 'Legacy/prototypeExtensions.js'
import UISchemeSettings from 'UI/scheme/SchemeSettings/index.js'
import { useTranslation } from '../../../../../shared/lib/localization'
import equipmentSchemesTreeIcon from '../../../../../assets/schemes/tree-root.png'
import schemesTreeIcon from '../../../../../assets/schemes/tree-item.png'

export default function SchemeInfoPanel({
  canUpdate = false,
  scheme,
  onUpdate,
  onResizeStart,
}) {
  const { locale } = useTranslation()
  const hostRef = useRef(null)
  const panelRef = useRef(null)
  const callbacksRef = useRef({ canUpdate, onUpdate })

  useLayoutEffect(() => {
    callbacksRef.current = { canUpdate, onUpdate }
  }, [canUpdate, onUpdate])

  useLayoutEffect(() => {
    const host = hostRef.current

    const panel = new UISchemeSettings(undefined, {
      editable: canUpdate === true,
    })

    panel.on('update', (event) => {
      if (callbacksRef.current.canUpdate === true && event?.attr) {
        callbacksRef.current.onUpdate?.(event.attr)
      }
    })

    panelRef.current = panel
    host.replaceChildren(panel.element)

    return () => {
      host.replaceChildren()
      panelRef.current = null
    }
  }, [locale, canUpdate])

  useLayoutEffect(() => {
    panelRef.current?.setData(scheme)
  }, [scheme, locale, canUpdate])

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
