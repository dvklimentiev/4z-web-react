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

    const gridColor = styles.getPropertyValue('--color-border-soft').trim()

    const adapter = new DatasetPlotlyAdapter(element)

    adapterRef.current = adapter

    void adapter
      .render({
        chartState,
        textColor,
        gridColor,
        onLegendClick: (nextMenu) => {
          setMenu(nextMenu)
        },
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

  function handleMenuAction(action, index) {
    adapterRef.current?.handleAction(action, index)

    setMenu(null)
  }

  if (!chartState.series.length) {
    return (
      <p className="dataset-chart__empty">{t('archive.chart.noParameters')}</p>
    )
  }

  if (!chartState.times.length) {
    return <p className="dataset-chart__empty">{t('archive.chart.noData')}</p>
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
