import { useEffect, useRef } from 'react'
import 'Legacy/prototypeExtensions.js'
import UIArchiveSettings from 'UI/archive/ArchiveSettings/index.js'
import { useTranslation } from '../../../../../shared/lib/localization'
import archiveParentIcon from '../../../../../assets/archive/tree-root.png'
import archiveChildIcon from '../../../../../assets/archive/tree-item.png'

export default function DatasetInfoPanel({ dataset, onUpdate, onResizeStart }) {
  const { locale } = useTranslation()
  const hostRef = useRef(null)
  const panelRef = useRef(null)
  const onUpdateRef = useRef(onUpdate)

  useEffect(() => {
    onUpdateRef.current = onUpdate
  }, [onUpdate])

  useEffect(() => {
    const host = hostRef.current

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
  }, [locale])

  useEffect(() => {
    panelRef.current?.setData(dataset)
  }, [dataset])

  const isRootItem = dataset.parent == null || Number(dataset.parent) === 0
  const infoIcon = isRootItem ? archiveParentIcon : archiveChildIcon

  return (
    <aside
      className="dataset-info-panel"
      style={{ '--dataset-info-icon': `url(${infoIcon})` }}
    >
      <div
        className="dataset-info-panel__resizer"
        onMouseDown={onResizeStart}
      />

      <div ref={hostRef} className="dataset-info-panel__content" />
    </aside>
  )
}
