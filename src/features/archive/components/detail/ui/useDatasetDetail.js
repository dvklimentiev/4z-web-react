import { useEffect, useMemo, useSyncExternalStore } from 'react'
import DatasetDetailFactory from '../model/DatasetDetailFactory'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function useDatasetDetail({
  dataset,
  archiveManager,
  onDatasetChange = null,
}) {
  const { locale } = useTranslation()
  const detail = useMemo(
    () =>
      DatasetDetailFactory.create({
        dataset,
        archiveManager,
        onDatasetChange,
      }),
    [dataset, archiveManager, onDatasetChange],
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
  return {
    state,
    presenter: detail.presenter,
  }
}
