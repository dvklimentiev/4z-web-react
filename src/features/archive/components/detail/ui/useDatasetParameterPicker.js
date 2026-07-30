import { useCallback, useEffect, useMemo } from 'react'
import DatasetParameterPickerWindowAdapter from './DatasetParameterPickerWindowAdapter'

export default function useDatasetParameterPicker({ unitId, presenter }) {
  const adapter = useMemo(() => new DatasetParameterPickerWindowAdapter(), [])

  useEffect(
    () => () => {
      adapter.destroy()
    },
    [adapter],
  )

  const openInsert = useCallback(
    (index) => {
      adapter.open({
        unitId,

        excludedIds: presenter.getExcludedParameterIds(),

        onSelect: (parameter) => presenter.insertParameter(index, parameter),
      })
    },
    [adapter, presenter, unitId],
  )

  const openReplace = useCallback(
    (index) => {
      adapter.open({
        unitId,

        excludedIds: presenter.getExcludedParameterIds(index),

        onSelect: (parameter) => presenter.replaceParameter(index, parameter),
      })
    },
    [adapter, presenter, unitId],
  )

  const close = useCallback(() => {
    adapter.close()
  }, [adapter])

  return {
    openInsert,
    openReplace,
    close,
  }
}
