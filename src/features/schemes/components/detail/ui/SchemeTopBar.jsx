import { useEffect, useRef } from 'react'
import { useTranslation } from '../../../../../shared/lib/localization'
import UISchemeDetailTopMenu from 'Modules/schemaDetail/view/UISchemeDetailTopMenu.js'
import 'UIKit/TopHeaderView/main.scss'

function getCurrentPage(scheme) {
  const tabs =
    scheme?.tabs && typeof scheme.tabs === 'object'
      ? Object.values(scheme.tabs)
      : []

  const currentTab = tabs.at(-1)

  return {
    url: currentTab?.meta?.url || scheme?.href || 'javascript:void(0);',
    title: currentTab?.meta?.title || scheme?.title || '-',
  }
}

export default function SchemeTopBar({
  scheme,
  onBack,
  onToggleInfo,
  onEdit,
  onZoomIn,
  onZoomOut,
}) {
  const { locale } = useTranslation()
  const hostRef = useRef(null)
  const menuRef = useRef(null)
  const callbacksRef = useRef({
    onBack,
    onToggleInfo,
    onEdit,
    onZoomIn,
    onZoomOut,
  })

  useEffect(() => {
    callbacksRef.current = { onBack, onToggleInfo, onEdit, onZoomIn, onZoomOut }
  }, [onBack, onToggleInfo, onEdit, onZoomIn, onZoomOut])

  useEffect(() => {
    const host = hostRef.current

    const menu = new UISchemeDetailTopMenu()

    menu.on('popto', () => callbacksRef.current.onBack?.())
    menu.on('toggle', () => callbacksRef.current.onToggleInfo?.())

    menu.on('select', (event) => {
      if (event?.type === 'edit') {
        callbacksRef.current.onEdit?.()
      }
      if (event?.type === 'zoomIn') {
        callbacksRef.current.onZoomIn?.()
      }
      if (event?.type === 'zoomOut') {
        callbacksRef.current.onZoomOut?.()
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
    const menu = menuRef.current
    const page = getCurrentPage(scheme)

    menu?.setName(scheme.name || '')
    menu?.setOnline(scheme.netstate)
    menu?.setCurrentPage(page.url, page.title)
  }, [scheme])

  return <div ref={hostRef} className="scheme-top-bar" />
}
