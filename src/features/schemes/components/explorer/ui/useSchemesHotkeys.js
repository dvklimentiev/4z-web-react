import { useEffect } from 'react'
import { getApplicationSettings } from '../../../../settings/model/settingsStorage'
import {
  isCtrlHotkey,
  isEditableTarget,
} from '../../../../../shared/lib/hotkeys'
import SchemeTreeModel from '../../list/model/SchemeTreeModel'
import { useTranslation } from '../../../../../shared/lib/localization'

function isSchemeHotkey(event, settings) {
  return [
    settings.hotKeySchemeCreate,
    settings.hotKeySchemeEdit,
    settings.hotKeySchemePrev,
    settings.hotKeySchemeNext,
    settings.hotKeySchemeRename,
    settings.hotKeySchemeRemove,
  ].some((code) => isCtrlHotkey(event, code))
}

export default function useSchemesHotkeys({
  items,
  search,
  selectedId,
  selectedScheme,
  presenter,
  permissions,
}) {
  const { t } = useTranslation()

  const canCreate = permissions?.canCreate === true
  const canUpdate = permissions?.canUpdate === true
  const canRemove = permissions?.canRemove === true

  useEffect(() => {
    function handleKeyDown(event) {
      const settings = getApplicationSettings()

      if (!isSchemeHotkey(event, settings)) {
        return
      }

      if (isEditableTarget(event.target)) {
        return
      }

      event.preventDefault()

      const treeModel = new SchemeTreeModel(items)
      const orderedSchemes = treeModel.getOrdered(search)

      const currentIndex = orderedSchemes.findIndex(
        (item) => String(item.id) === String(selectedId),
      )

      function selectByIndex(index) {
        const scheme = orderedSchemes[index]

        if (scheme) {
          presenter.selectScheme(scheme)
        }
      }

      if (isCtrlHotkey(event, settings.hotKeySchemeCreate)) {
        if (!canCreate) return
        presenter.openCreate(selectedScheme ?? null)
        return
      }

      if (isCtrlHotkey(event, settings.hotKeySchemeEdit)) {
        if (!canUpdate) return
        presenter.openEditor()
        return
      }

      if (isCtrlHotkey(event, settings.hotKeySchemeRename)) {
        if (!canUpdate) return
        presenter.openProfile()
        return
      }

      if (isCtrlHotkey(event, settings.hotKeySchemeRemove)) {
        if (!canRemove) return
        if (!selectedScheme) {
          return
        }

        const confirmed = window.confirm(
          t('schemes.confirmations.removeWithChildren', {
            name: selectedScheme.name,
          }),
        )

        if (confirmed) {
          presenter.removeScheme(selectedScheme)
        }

        return
      }

      if (isCtrlHotkey(event, settings.hotKeySchemePrev)) {
        selectByIndex(currentIndex > 0 ? currentIndex - 1 : 0)

        return
      }

      if (isCtrlHotkey(event, settings.hotKeySchemeNext)) {
        selectByIndex(
          currentIndex >= 0
            ? Math.min(currentIndex + 1, orderedSchemes.length - 1)
            : 0,
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown, true)

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true)
    }
  }, [
    items,
    search,
    selectedId,
    selectedScheme,
    presenter,
    t,
    canCreate,
    canUpdate,
    canRemove,
  ])
}
