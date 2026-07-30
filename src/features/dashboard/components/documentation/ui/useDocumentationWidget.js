import { useEffect, useMemo, useSyncExternalStore } from 'react'
import DocumentationWidgetFactory from '../model/DocumentationWidgetFactory'

export default function useDocumentationWidget({ settings }) {
  const widget = useMemo(
    () =>
      DocumentationWidgetFactory.create({
        settings,
      }),
    [settings],
  )

  const { manager, presenter } = widget

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  useEffect(() => {
    presenter.initialize(widget.settings)
  }, [presenter, widget.settings])

  return {
    state,
    presenter,
  }
}
