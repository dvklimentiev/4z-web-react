import { useEffect, useMemo, useSyncExternalStore } from 'react'
import DatasetProfileFormFactory from '../model/DatasetProfileFormFactory'

function missingSaveHandler() {
  throw new Error('Обработчик сохранения набора данных не указан.')
}

export default function useDatasetProfileForm({
  dataset = null,
  parent = null,
  onSave,
}) {
  const hasDataset = dataset != null
  const datasetId = dataset?.id ?? null
  const datasetName = dataset?.name ?? ''
  const datasetDescription = dataset?.description ?? ''

  const parentId = parent?.id ?? null
  const parentName = parent?.name ?? ''

  const form = useMemo(
    () =>
      DatasetProfileFormFactory.create({
        dataset: hasDataset
          ? {
              id: datasetId,
              name: datasetName,
              description: datasetDescription,
            }
          : null,

        parent:
          parentId == null
            ? null
            : {
                id: parentId,
                name: parentName,
              },

        onSave: missingSaveHandler,
      }),
    [
      hasDataset,
      datasetId,
      datasetName,
      datasetDescription,
      parentId,
      parentName,
    ],
  )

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
