import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
} from 'react'
import 'Legacy/prototypeExtensions.js'
import UISchemeDetailViewerView from 'Modules/scheme/view/SchemeDetailViewerView.js'
import { GChartRes } from 'Modules/scheme/model/res/index.js'
import UIElementsSVGLibraly from 'Modules/scheme/view/ElementsSVGLibraly/index.js'
import SchemeViewerModel from '../model/SchemeViewerModel'
import useSchemeViewerValues from './useSchemeViewerValues'

const MIN_ZOOM = 0.2
const MAX_ZOOM = 2.2
const ZOOM_STEP = 0.1

const SchemeViewer = forwardRef(function SchemeViewer(
  { model, proxy, getCurrentValues, subscribeCurrentValues, onEvent },
  ref,
) {
  const hostRef = useRef(null)
  const viewerRef = useRef(null)
  const onEventRef = useRef(onEvent)
  const zoomRef = useRef(1)

  const viewerModel = useMemo(() => new SchemeViewerModel(proxy), [proxy])

  useEffect(() => {
    onEventRef.current = onEvent
  }, [onEvent])

  useImperativeHandle(
    ref,
    () => ({
      zoomIn() {
        zoomRef.current = Math.min(MAX_ZOOM, zoomRef.current + ZOOM_STEP)

        viewerRef.current?.zoom(zoomRef.current)
      },

      zoomOut() {
        zoomRef.current = Math.max(MIN_ZOOM, zoomRef.current - ZOOM_STEP)

        viewerRef.current?.zoom(zoomRef.current)
      },

      zoom(scale) {
        const value = Number(scale)

        if (!Number.isFinite(value)) {
          return
        }

        zoomRef.current = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, value))

        viewerRef.current?.zoom(zoomRef.current)
      },
    }),
    [],
  )

  useEffect(() => {
    const host = hostRef.current
    const viewer = new UISchemeDetailViewerView(GChartRes.elementsLib)
    const svgLibrary = UIElementsSVGLibraly.build()

    viewer.on('event', (event) => {
      onEventRef.current?.(event)
    })

    viewerRef.current = viewer
    host.replaceChildren(svgLibrary, viewer.element)

    return () => {
      host.replaceChildren()
      viewerRef.current = null
    }
  }, [])

  useEffect(() => {
    viewerRef.current?.load(viewerModel.parseSchemeData(model))
  }, [model, viewerModel])

  useSchemeViewerValues({
    viewerModel,
    getCurrentValues,
    subscribeCurrentValues,

    onRows: (rows) => {
      viewerRef.current?.publish(rows)
    },

    onError: (error) => {
      console.error('Failed to update scheme values.', error)
    },
  })

  return <div ref={hostRef} className="scheme-detail__viewer" />
})

export default SchemeViewer
