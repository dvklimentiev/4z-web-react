import { useEffect, useMemo, useRef, useState } from 'react'
import DatasetChartModel from '../model/DatasetChartModel'
import DatasetChartMenu from './DatasetChartMenu.jsx'
import DatasetPlotlyAdapter from './DatasetPlotlyAdapter'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function DatasetChart({ rows, proxy }) {
  const { t } = useTranslation()
  const chartRef = useRef(null)
  const adapterRef = useRef(null)

  const [menu, setMenu] = useState(null)
  const [chartMode, setChartMode] = useState('zoom')
  const [controls, setControls] = useState({
    chart: null,
    items: [],
  })

  const chartState = useMemo(
    () =>
      new DatasetChartModel(rows, proxy).createState((id) =>
        t('archive.parameters.defaultName', { id }),
      ),
    [rows, proxy, t],
  )

  useEffect(() => {
    const element = chartRef.current

    if (!element || !chartState.times.length || !chartState.series.length) {
      return
    }

    const styles = getComputedStyle(document.documentElement)
    const textColor = styles.getPropertyValue('--color-text').trim()
    const gridColor = styles.getPropertyValue('--color-chart-grid').trim()

    const adapter = new DatasetPlotlyAdapter(element)
    adapterRef.current = adapter

    void adapter
      .render({
        chartState,
        textColor,
        gridColor,
        axisLabels: {
          time: t('archive.chart.axes.time'),
          value: t('archive.chart.axes.value'),
        },
        onLegendClick: setMenu,
      })
      .then(() => {
        if (adapter.isDestroyed) return

        setChartMode('zoom')

        setControls({
          chart: chartState,
          items: adapter.settings.map((item, index) => ({
            ...item,
            color: element.data?.[index]?.line?.color,
          })),
        })
      })
      .catch((error) => {
        console.error('Failed to render dataset chart.', error)
      })

    return () => {
      adapter.destroy()

      if (adapterRef.current === adapter) {
        adapterRef.current = null
      }
    }
  }, [chartState])

  async function handleChartControl(action) {
    const adapter = adapterRef.current

    if (!adapter || controls.chart !== chartState) return

    const isModeAction = action === 'zoom' || action === 'pan'

    const nextAction = isModeAction && chartMode === action ? false : action

    try {
      await adapter.control(nextAction)

      if (!adapter.isDestroyed && isModeAction) {
        setChartMode(nextAction)
      }
    } catch (error) {
      console.error('Failed to update chart controls.', error)
    }
  }

  function handleMenuAction(action, index) {
    const adapter = adapterRef.current

    if (!adapter || controls.chart !== chartState) return
    if (!adapter.handleAction(action, index)) return

    setControls((current) => ({
      ...current,
      items: current.items.map((item, itemIndex) => ({
        ...item,
        ...adapter.settings[itemIndex],
      })),
    }))

    setMenu(null)
  }

  function openSeriesMenu(event, index) {
    event.stopPropagation()

    const item = controls.items[index]
    if (!item) return

    const rect = event.currentTarget.getBoundingClientRect()

    setMenu({
      index,
      x: rect.left,
      y: rect.bottom + 4,
      isVisible: item.visible,
      isLinear: item.shape === 'linear',
    })
  }

  if (!chartState.series.length) {
    return (
      <p className="dataset-chart__empty">{t('archive.chart.noParameters')}</p>
    )
  }

  if (!chartState.times.length) {
    return <p className="dataset-chart__empty">{t('archive.chart.noData')}</p>
  }

  const isReady = controls.chart === chartState

  return (
    <div className="dataset-chart-panel">
      <div className="dataset-chart-toolbar">
        <strong className="dataset-chart-toolbar__title">
          {t('archive.chart.toolbar.title')}
        </strong>

        <div
          className="dataset-chart-toolbar__actions"
          role="group"
          aria-label={t('archive.chart.toolbar.title')}
        >
          {['zoom', 'pan', 'reset'].map((action) => (
            <button
              className="dataset-chart-tool"
              key={action}
              type="button"
              disabled={!isReady}
              aria-pressed={
                action === 'reset' ? undefined : chartMode === action
              }
              onClick={() => handleChartControl(action)}
            >
              {t(`archive.chart.toolbar.${action}`)}
            </button>
          ))}
        </div>
      </div>

      <p className="dataset-chart-hint">{t('archive.chart.toolbar.hint')}</p>

      <div ref={chartRef} className="dataset-chart" />

      <div className="dataset-chart-legend">
        {chartState.series.map((series, index) => {
          const item = controls.items[index]
          const isVisible = item?.visible ?? true

          return (
            <div
              className="dataset-chart-legend__item"
              data-visible={isVisible}
              key={`${series.id}-${index}`}
            >
              <label className="dataset-chart-legend__label">
                <input
                  type="checkbox"
                  checked={isVisible}
                  disabled={!isReady}
                  onChange={() => handleMenuAction('visibility', index)}
                />

                <span
                  className="dataset-chart-legend__color"
                  style={{
                    backgroundColor:
                      item?.color || `var(--color-chart-${(index % 6) + 1})`,
                  }}
                  aria-hidden="true"
                />

                <span>{series.name}</span>
              </label>

              <button
                className="dataset-chart-legend__menu"
                type="button"
                disabled={!isReady}
                aria-label={`${t('archive.table.parameterActions')}: ${series.name}`}
                aria-haspopup="true"
                onClick={(event) => openSeriesMenu(event, index)}
              >
                ⋮
              </button>
            </div>
          )
        })}
      </div>

      {menu && (
        <DatasetChartMenu
          menu={menu}
          onAction={handleMenuAction}
          onClose={() => setMenu(null)}
        />
      )}
    </div>
  )
}
