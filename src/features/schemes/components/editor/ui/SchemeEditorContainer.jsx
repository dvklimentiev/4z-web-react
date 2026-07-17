import { useEffect, useMemo } from 'react'
import SchemeEditor from './SchemeEditor'
import SchemeEditorWindowAdapter from './SchemeEditorWindowAdapter'

export default function SchemeEditorContainer({
  scheme,
  unitId,
  onClose,
  onSave,
  onProxyChange,
}) {
  const windowAdapter = useMemo(
    () =>
      new SchemeEditorWindowAdapter({
        unitId,
      }),
    [unitId],
  )

  useEffect(() => {
    windowAdapter.setOnProxyChange(onProxyChange)
  }, [windowAdapter, onProxyChange])

  useEffect(() => {
    windowAdapter.closeDataSource()
  }, [scheme?.id, windowAdapter])

  useEffect(
    () => () => {
      windowAdapter.destroy()
    },
    [windowAdapter],
  )

  if (!scheme) {
    return null
  }

  return (
    <SchemeEditor
      scheme={scheme}
      onClose={() => {
        windowAdapter.closeDataSource()
        onClose?.()
      }}
      onSave={async (model) => {
        await onSave?.(model)
        windowAdapter.closeDataSource()
      }}
      onDataSource={(node) => {
        windowAdapter.openDataSource(node, scheme)
      }}
      onExport={(model) => {
        windowAdapter.openExport(model, scheme)
      }}
    />
  )
}
