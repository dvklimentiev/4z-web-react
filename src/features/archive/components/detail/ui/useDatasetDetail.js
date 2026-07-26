import { useEffect, useMemo, useSyncExternalStore } from 'react'
import DatasetDetailFactory from '../model/DatasetDetailFactory'

export default function useDatasetDetail({
  dataset,
  archiveManager,
  onDatasetChange = null,
}) {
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
