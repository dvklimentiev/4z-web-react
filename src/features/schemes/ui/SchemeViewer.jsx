import { useEffect, useMemo, useRef,  useImperativeHandle, forwardRef } from 'react'
import 'Legacy/prototypeExtensions.js'
import UISchemeDetailViewerView from 'Modules/scheme/view/SchemeDetailViewerView.js'
import { GChartRes } from 'Modules/scheme/model/res/index.js'
import UIElementsSVGLibraly from 'Modules/scheme/view/ElementsSVGLibraly/index.js'
import { fetchCurrentSchemeValues } from '../api/schemesApi.js'
import { subscribeWsEvent } from '../../../shared/api/wsClient.js'

function parseValue(value, fallback) {
  if (value && typeof value === 'object') {
    return value
  }

  try {
    return JSON.parse(value || fallback)
  } catch {
    return JSON.parse(fallback)
  }
}

function buildProxyMap(proxy) {
  return Object.entries(parseValue(proxy, '{}')).reduce(
    (result, [nodeKey, nodeProxy]) => {
      const nodeName = nodeProxy.name || nodeKey

      ;(nodeProxy.incoming || []).forEach((item) => {
        if (item.parameterId === null || item.parameterId === undefined) {
          return
        }

        const id = String(item.parameterId)

        if (!result[id]) {
          result[id] = []
        }

        result[id].push({
          node: nodeName,
          parameter: item.parameter,
        })
      })

      return result
    },
    {},
  )
}

function normalizeValue(item) {
  if (item.type === 'float') {
    const value = Number.parseFloat(item.value)
    return Number.isNaN(value) ? 0 : value
  }

  if (item.type === 'int' || item.type === 'word') {
    const value = Number.parseInt(item.value, 10)
    return Number.isNaN(value) ? 0 : value
  }

  if (item.type === 'bool') {
    return item.value === true || item.value === 1 || item.value === '1'
  }

  return item.value
}

const SchemeViewer = forwardRef(function SchemeViewer({ model, proxy, onEvent}, ref) {
  const hostRef = useRef(null)
  const viewerRef = useRef(null)
  const onEventRef = useRef(onEvent)
  var zoom = 1.0

  useImperativeHandle(ref, () => ({
    zoomIn: () => {
      console.log('useImperativeHandle', 'ZoomIn', zoom)
      if (zoom <= 2.2) zoom += 0.1
      viewerRef.current?.zoom(zoom)
    },
    zoomOut: () => { 
      console.log('useImperativeHandle', 'ZoomIn', zoom)
      if (zoom >= 0.2) zoom -= 0.1
      viewerRef.current?.zoom(zoom)
    },
    zoom: (s) => { 
      console.log('useImperativeHandle', 'zoom', s)
      viewerRef.current?.zoom(s)
    },
  }))

  useEffect(() => {
    onEventRef.current = onEvent
  }, [onEvent])
  const proxyMap = useMemo(() => buildProxyMap(proxy), [proxy])
  const parameterIds = useMemo(() => Object.keys(proxyMap), [proxyMap])

  useEffect(() => {
    const host = hostRef.current
    const viewer = new UISchemeDetailViewerView(GChartRes.elementsLib)
    viewer.on('event', (event) => {
      onEventRef.current?.(event)
    })
    const svgLibrary = UIElementsSVGLibraly.build()

    viewerRef.current = viewer
    host.replaceChildren(svgLibrary, viewer.element)
    
  

    return () => {
      host.replaceChildren()
      viewerRef.current = null
    }
  }, [])

  useEffect(() => {
    return subscribeWsEvent('node.onEvent', (event) => {
      console.log('node.onEvent:', event)
      const values = Array.isArray(event.data) ? event.data : []

      const rows = values.flatMap((item) => {
        const data = item?.__data ?? item
        const id = String(data?.id ?? data?.parameterId ?? '')
        const mappedRows = proxyMap[id]

        if (!mappedRows) {
          return []
        }

        return mappedRows.map((row) => ({
          ...row,
          value: normalizeValue(data),
        }))
      })

      if (rows.length) {
        viewerRef.current?.publish(rows)
      }
    })
  }, [proxyMap])

  useEffect(() => {
    viewerRef.current?.load(parseValue(model, '{"nodes":[]}'))
  }, [model])

  useEffect(() => {
    if (!parameterIds.length) {
      return
    }

    let isCancelled = false
    let timerId

    async function refreshValues() {
      try {
        const values = await fetchCurrentSchemeValues(parameterIds)

        console.log('scheme parameterIds:', parameterIds)
        console.log('scheme values:', values)
        console.log('scheme first value:', values[0])
        console.log('scheme first keys:', Object.keys(values[0] || {}))

        if (isCancelled) {
          return
        }

        const rows = values.flatMap((item) => {
          const id = String(item.id ?? item.parameterId ?? '')
          const mappedRows = proxyMap[id]

          if (!mappedRows) {
            return []
          }

          return mappedRows.map((row) => ({
            ...row,
            value: normalizeValue(item),
          }))
        })

        if (rows.length) {
          viewerRef.current?.publish(rows)
        }
      } catch (error) {
        console.error('Не удалось обновить значения схемы', error)
      } finally {
        if (!isCancelled) {
          timerId = window.setTimeout(refreshValues, 1000)
        }
      }
    }

    refreshValues()

    return () => {
      isCancelled = true
      window.clearTimeout(timerId)
    }
  }, [parameterIds, proxyMap])

  return <div ref={hostRef} className="scheme-detail__viewer" />
})

export default SchemeViewer