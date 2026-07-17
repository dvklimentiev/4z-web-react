import { useEffect, useState, useSyncExternalStore } from 'react'
import SchemeListSettingsEditorFactory from '../model/SchemeListSettingsEditorFactory'

export default function useSchemeListSettingsEditor({
  connector,
  unitId,
  settings,
  onChange,
}) {
  const [editor] = useState(() =>
    SchemeListSettingsEditorFactory.create({
      connector,
      unitId,
      settings,
      onChange,
    }),
  )

  const { manager, presenter } = editor

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  useEffect(() => {
    presenter.initialize()

    return () => {
      presenter.dispose()
    }
  }, [presenter])

  const visibleItems = presenter.getVisibleItems()

  return {
    state,
    presenter,
    visibleItems,
  }
}
