import { useMemo, useSyncExternalStore } from 'react'
import SchemeProfileFormManager from '../model/SchemeProfileFormManager'
import SchemeProfileFormPresenter from '../presenter/SchemeProfileFormPresenter'

export default function useSchemeProfileForm({ scheme, onSave }) {
  const manager = useMemo(
    () =>
      new SchemeProfileFormManager({
        name: scheme?.name ?? '',
        description: scheme?.description ?? '',
      }),
    [scheme?.name, scheme?.description],
  )

  const presenter = useMemo(
    () =>
      new SchemeProfileFormPresenter({
        manager,
        onSave,
      }),
    [manager, onSave],
  )

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  return {
    state,
    presenter,
  }
}
