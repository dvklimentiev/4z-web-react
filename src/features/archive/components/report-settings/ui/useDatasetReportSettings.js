import { useEffect, useMemo, useSyncExternalStore } from 'react'
import DatasetReportSettingsFactory from '../model/DatasetReportSettingsFactory'

function missingSaveHandler() {
  throw new Error('Обработчик сохранения настроек отчёта не указан.')
}

export default function useDatasetReportSettings({
  dataset = null,
  proxy = null,
  settings = null,
  onSave,
}) {
  const datasetId = dataset?.id ?? null
  const datasetName = typeof dataset?.name === 'string' ? dataset.name : ''

  const dateStart = typeof proxy?.dateStart === 'string' ? proxy.dateStart : ''

  const dateFinish =
    typeof proxy?.dateFinish === 'string' ? proxy.dateFinish : ''

  const parametersKey = JSON.stringify({
    ids: Array.isArray(proxy?.ids) ? proxy.ids : [],
    names: Array.isArray(proxy?.names) ? proxy.names : [],
  })

  const settingsKey = JSON.stringify(settings ?? null)

  const form = useMemo(() => {
    const parameters = JSON.parse(parametersKey)
    const savedSettings = JSON.parse(settingsKey)

    return DatasetReportSettingsFactory.create({
      dataset: {
        id: datasetId,
        name: datasetName,
      },

      proxy: {
        dateStart,
        dateFinish,
        ids: parameters.ids,
        names: parameters.names,
      },

      settings: savedSettings,
      onSave: missingSaveHandler,
    })
  }, [
    datasetId,
    datasetName,
    dateStart,
    dateFinish,
    parametersKey,
    settingsKey,
  ])

  useEffect(() => {
    form.presenter.setOnSave(onSave)
  }, [form.presenter, onSave])

  const state = useSyncExternalStore(
    (listener) => form.manager.subscribe(listener),
    () => form.manager.getState(),
  )

  return {
    state,
    presenter: form.presenter,
  }
}
