import { useEffect, useRef, useState } from 'react'
import Plotly from 'plotly.js-dist-min'
import DatasetChartMenu from './DatasetChartMenu.jsx'

function parseNumber(value) {
  if (value === '-' || value == null || value === '') {
    return null
  }

  const number = Number(value)

  return Number.isFinite(number) ? number : null
}

function buildChartData(rows, ids, names) {
  let minimum = Infinity
  let maximum = -Infinity

  const x = rows.map((row) => row.time)

  const traces = ids.map((id, parameterIndex) => {
    const y = rows.map((row) => {
      const value = parseNumber(row[id])

      if (value !== null) {
        minimum = Math.min(minimum, value)
        maximum = Math.max(maximum, value)
      }

      return value
    })

    return {
      x,
      y,
      name: names?.[parameterIndex] || `Параметр ${id}`,
      type: 'scatter',
      mode: 'lines',
      connectgaps: false,
      line: {
        shape: 'linear',
      },
    }
  })

  const gapTraces = ids.map((id) => {
    const y = new Array(rows.length).fill(null)
    let index = 0

    while (index < rows.length) {
      if (parseNumber(rows[index][id]) !== null) {
        index += 1
        continue
      }

      const gapStart = index

      while (index < rows.length && parseNumber(rows[index][id]) === null) {
        index += 1
      }

      const previous = gapStart > 0 ? parseNumber(rows[gapStart - 1][id]) : null

      const next = index < rows.length ? parseNumber(rows[index][id]) : null

      if (previous !== null) {
        y[gapStart - 1] = previous

        for (let gapIndex = gapStart; gapIndex < index; gapIndex += 1) {
          y[gapIndex] = previous
        }
      }

      if (next !== null) {
        y[index] = next
      }
    }

    return {
      x,
      y,
      type: 'scatter',
      mode: 'lines',
      showlegend: false,
      hoverinfo: 'skip',
      line: {
        shape: 'linear',
        color: 'red',
      },
    }
  })

  return {
    traces: [...traces, ...gapTraces],
    minimum: minimum === Infinity ? 0 : minimum,
    maximum: maximum === -Infinity ? 0 : maximum,
  }
}

export default function DatasetChart({ rows, proxy }) {
  const chartRef = useRef(null)
  const settingsRef = useRef([])
  const traceCountRef = useRef(0)
  const [menu, setMenu] = useState(null)
  const ids = proxy?.ids
  const names = proxy?.names

  useEffect(() => {
    const element = chartRef.current

    if (!element || !rows.length || !ids?.length) return

    const styles = getComputedStyle(document.documentElement)
    const textColor = styles.getPropertyValue('--color-text').trim()
    const gridColor = styles.getPropertyValue('--color-border-soft').trim()

    const chartData = buildChartData(rows, ids, names)

    traceCountRef.current = ids.length
    settingsRef.current = ids.map(() => ({
      visible: true,
      shape: 'linear',
    }))

    function handleLegendClick(event) {
      const index = event.curveNumber
      const settings = settingsRef.current[index]

      if (!settings || index >= traceCountRef.current) {
        return false
      }

      setMenu({
        index,
        x: event.event?.clientX ?? 0,
        y: event.event?.clientY ?? 0,
        isVisible: settings.visible,
        isLinear: settings.shape === 'linear',
      })

      return false
    }

    Plotly.react(
      element,
      chartData.traces,
      {
        autosize: true,
        margin: {
          l: 75,
          r: 50,
          t: 50,
          b: 75,
        },
        paper_bgcolor: 'transparent',
        plot_bgcolor: 'transparent',
        font: {
          color: textColor,
        },

        xaxis: {
          title: 't',
          type: 'date',
          tickformat: '%M:%S',
          showgrid: true,
          gridcolor: gridColor,
          showline: true,
          linecolor: gridColor,
          ticks: 'outside',
          tickcolor: gridColor,
          zeroline: false,
        },

        yaxis: {
          title: 'f(t)',
          range: [chartData.minimum - 1, chartData.maximum + 1],
          fixedrange: true,
          showgrid: true,
          gridcolor: gridColor,
          showline: true,
          linecolor: gridColor,
          ticks: 'outside',
          tickcolor: gridColor,
          zeroline: true,
          zerolinecolor: gridColor,
        },

        showlegend: true,

        legend: {
          orientation: 'h',
        },
      },
      {
        responsive: true,
        displaylogo: false,
      },
    ).then(() => {
      element.on('plotly_legendclick', handleLegendClick)
    })

    return () => {
      element.removeListener?.('plotly_legendclick', handleLegendClick)
      Plotly.purge(element)
    }
  }, [rows, ids, names])

  function handleMenuAction(action, index) {
    const element = chartRef.current
    const settings = settingsRef.current[index]

    if (!element || !settings) return

    if (action === 'visibility') {
      settings.visible = !settings.visible
      const visible = settings.visible ? true : 'legendonly'

      Plotly.restyle(element, { visible }, [
        index,
        index + traceCountRef.current,
      ])
    }

    if (action === 'shape') {
      settings.shape = settings.shape === 'linear' ? 'hv' : 'linear'

      Plotly.restyle(element, { 'line.shape': settings.shape }, [
        index,
        index + traceCountRef.current,
      ])
    }

    setMenu(null)
  }

  if (!ids?.length) {
    return <p className="dataset-chart__empty">Параметры не добавлены</p>
  }

  if (!rows.length) {
    return (
      <p className="dataset-chart__empty">
        За выбранный период данные для графика отсутствуют
      </p>
    )
  }

  return (
    <>
      <div ref={chartRef} className="dataset-chart" />

      {menu && (
        <DatasetChartMenu
          menu={menu}
          onAction={handleMenuAction}
          onClose={() => setMenu(null)}
        />
      )}
    </>
  )
}
