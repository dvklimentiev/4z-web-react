import { useEffect, useRef, useState } from 'react'
import { FilePickerModal, useFilesServices } from '../../../../files'
import { createPortal } from 'react-dom'
import 'Legacy/prototypeExtensions.js'
import UIChartWorkArea from 'Modules/scheme/view/UIChartWorkArea.js'
import { GChartRes } from 'Modules/scheme/model/res/index.js'
import { useTranslation } from '../../../../../shared/lib/localization'
import 'UIKit/PopupWindow/main.scss'

function parseModel(model) {
  if (!model) {
    return { nodes: [] }
  }

  if (typeof model === 'object') {
    return model
  }

  try {
    return JSON.parse(model)
  } catch {
    return { nodes: [] }
  }
}

export default function SchemeEditor({
  scheme,
  onClose,
  onSave,
  onDataSource,
  onExport,
}) {
  const { locale, t } = useTranslation()
  const hostRef = useRef(null)
  const { filesApi, permissionsApi } = useFilesServices()
  const [imagePicker, setImagePicker] = useState(null)
  const callbacksRef = useRef({
    onSave,
    onDataSource,
    onExport,
  })

  useEffect(() => {
    callbacksRef.current = {
      onSave,
      onDataSource,
      onExport,
    }
  }, [onSave, onDataSource, onExport])

  useEffect(() => {
    const host = hostRef.current
    const workArea = new UIChartWorkArea(GChartRes, {
      onPickImage(apply) {
        setImagePicker({ apply })
      },
    })

    workArea.load(parseModel(scheme.data))

    workArea.on('save', (model) => {
      callbacksRef.current.onSave(model)
    })

    workArea.on('datasource', (node) => {
      callbacksRef.current.onDataSource?.(node, workArea.model)
    })

    workArea.on('export', () => {
      callbacksRef.current.onExport?.(workArea.model)
    })

    host.replaceChildren(workArea.element)

    return () => {
      host.replaceChildren()
      setImagePicker(null)
    }
  }, [locale, scheme.data, scheme.id])

  return createPortal(
    <div className="grv-gwindow__main __visible scheme-editor-window">
      <div className="grv-gwindow__container">
        <div className="grv-gwindow__head">
          <div className="button-ctrl window-icon" onClick={onClose}>
            <a
              href="#"
              aria-label={t('schemes.editor.back')}
              onClick={(event) => event.preventDefault()}
            />
          </div>

          <div className="grv-gwindow__head caption">
            <span>
              {t('schemes.editor.title', {
                name: scheme.name,
              })}
            </span>
          </div>

          <div className="grv-gwindow__head panel" />
        </div>

        <div className="grv-gwindow__content">
          <div ref={hostRef} className="scheme-editor-host" />
        </div>
        {imagePicker && (
          <FilePickerModal
            filesApi={filesApi}
            permissionsApi={permissionsApi}
            category="image"
            onSelect={(file) => {
              if (!imagePicker.apply(file.url)) {
                throw new Error(t('files.picker.applyError'))
              }
            }}
            onClose={() => setImagePicker(null)}
          />
        )}
      </div>
    </div>,
    document.body,
  )
}
