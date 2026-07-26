import { useEffect } from 'react'
import { getApplicationSettings } from '../../../../settings/model/settingsStorage'
import {
  isCtrlHotkey,
  isEditableTarget,
} from '../../../../../shared/lib/hotkeys'

function isDatasetHotkey(event, settings) {
  return [
    settings.hotKeyDatasetCreate,
    settings.hotKeyDatasetEdit,
    settings.hotKeyDatasetPrev,
    settings.hotKeyDatasetNext,
    settings.hotKeyDatasetRename,
    settings.hotKeyDatasetRemove,
  ].some((code) => isCtrlHotkey(event, code))
}

export default function useArchiveHotkeys({
  presenter,
  selectedDataset,
  isBlocked = false,
}) {
  useEffect(() => {
    if (isBlocked) {
      return undefined
    }

    function handleKeyDown(event) {
      const settings = getApplicationSettings()

      if (!isDatasetHotkey(event, settings)) {
        return
      }

      if (isEditableTarget(event.target)) {
        return
      }

      event.preventDefault()

      if (isCtrlHotkey(event, settings.hotKeyDatasetCreate)) {
        presenter.openCreate(selectedDataset ?? null)
        return
      }

      if (
        isCtrlHotkey(event, settings.hotKeyDatasetEdit) ||
        isCtrlHotkey(event, settings.hotKeyDatasetRename)
      ) {
        presenter.openProfile()
        return
      }

      if (isCtrlHotkey(event, settings.hotKeyDatasetRemove)) {
        presenter.requestRemoveDataset(selectedDataset)
        return
      }

      if (isCtrlHotkey(event, settings.hotKeyDatasetPrev)) {
        presenter.selectRelativeDataset(-1)
        return
      }

      if (isCtrlHotkey(event, settings.hotKeyDatasetNext)) {
        presenter.selectRelativeDataset(1)
      }
    }

    window.addEventListener('keydown', handleKeyDown, true)

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true)
    }
  }, [isBlocked, presenter, selectedDataset])
}
