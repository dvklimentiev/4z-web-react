import { useEffect, useRef } from 'react'
import UIArchiveDetailViewTopMenu from 'Modules/archive/view/UIArchiveDetailViewTopMenu.js'
import 'UIKit/TopHeaderView/main.scss'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function DatasetTopBar({
  dataset,
  onBack,
  onToggleInfo,
  onEdit,
}) {
  const { locale } = useTranslation()
  const hostRef = useRef(null)
  const menuRef = useRef(null)
  const callbacksRef = useRef({ onBack, onToggleInfo, onEdit })

  useEffect(() => {
    callbacksRef.current = { onBack, onToggleInfo, onEdit }
  }, [onBack, onToggleInfo, onEdit])

  useEffect(() => {
    const host = hostRef.current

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
  }, [locale])

  useEffect(() => {
    menuRef.current?.setName(dataset.name || '')
    menuRef.current?.setCurrentPage('javascript:void(0);', '-')
  }, [dataset])

  return <div ref={hostRef} className="dataset-top-bar" />
}
