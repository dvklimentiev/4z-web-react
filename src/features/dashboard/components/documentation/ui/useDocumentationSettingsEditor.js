import { useEffect, useState, useSyncExternalStore } from 'react'
import DocumentationSettingsEditorFactory from '../model/DocumentationSettingsEditorFactory'

export default function useDocumentationSettingsEditor({ settings, onChange }) {
  const [editor] = useState(() =>
    DocumentationSettingsEditorFactory.create({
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
  }, [presenter])

  return {
    state,
    presenter,
  }
}
