import { useEffect, useRef } from 'react'
import Preferences from 'Lib/preferences/index.js'
import UIArchiveDetailViewTopMenu from 'Modules/archive/view/UIArchiveDetailViewTopMenu.js'
import 'UIKit/TopHeaderView/main.scss'

export default function DatasetTopBar({
  dataset,
  onBack,
  onToggleInfo,
  onEdit,
}) {
  const hostRef = useRef(null)
  const menuRef = useRef(null)
  const callbacksRef = useRef({ onBack, onToggleInfo, onEdit })

  useEffect(() => {
    callbacksRef.current = { onBack, onToggleInfo, onEdit }
  }, [onBack, onToggleInfo, onEdit])

  useEffect(() => {
    const host = hostRef.current
    Preferences.G_LOC = 'ru'

    const menu = new UIArchiveDetailViewTopMenu()

    menu.on('popto', () => callbacksRef.current.onBack?.())
    menu.on('toggle', () => callbacksRef.current.onToggleInfo?.())
    menu.on('select', (event) => {
      if (event?.type === 'edit') {
        callbacksRef.current.onEdit?.()
      }
    })

    menuRef.current = menu
    host.replaceChildren(menu.element)

    return () => {
      host.replaceChildren()
      menuRef.current = null
    }
  }, [])

  useEffect(() => {
    menuRef.current?.setName(dataset.name || '')
    menuRef.current?.setCurrentPage('javascript:void(0);', '-')
  }, [dataset])

  return <div ref={hostRef} className="dataset-top-bar" />
}
