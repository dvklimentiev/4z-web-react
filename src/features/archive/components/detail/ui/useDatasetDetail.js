import { useEffect, useState, useSyncExternalStore } from 'react'
import DatasetDetailFactory from '../model/DatasetDetailFactory'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function useDatasetDetail({
  dataset,
  archiveManager,
  onDatasetChange = null,
}) {
  const { locale } = useTranslation()
  const [detail] = useState(() =>
    DatasetDetailFactory.create({
      dataset,
      archiveManager,
      onDatasetChange,
    }),
  )

  const state = useSyncExternalStore(
    (listener) => detail.manager.subscribe(listener),

    () => detail.manager.getState(),
  )

  useEffect(() => {
    detail.presenter.setLocale(locale)
  }, [detail.presenter, locale])

  useEffect(() => {
    detail.presenter.initialize()

    return () => {
      detail.presenter.cancelRequests()
    }
  }, [detail.presenter])

  useEffect(() => {
    if (detail.manager.getDataset() === dataset) {
      return
    }

    detail.presenter.cancelRequests()
    detail.manager.setDataset(dataset)
    void detail.presenter.initialize()
  }, [dataset, detail])
  return {
    state,
    presenter: detail.presenter,
  }
}
