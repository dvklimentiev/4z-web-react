import { useMemo, useSyncExternalStore } from 'react'
import SchemeDetailManager from '../model/SchemeDetailManager'
import SchemeDetailStorage from '../model/SchemeDetailStorage'
import SchemeDetailPresenter from '../presenter/SchemeDetailPresenter'

export default function useSchemeDetail({ schemeId, schemesManager }) {
  const detail = useMemo(() => {
    const storage = new SchemeDetailStorage({
      schemeId,
    })

    const manager = new SchemeDetailManager(storage.getSettings())

    const presenter = new SchemeDetailPresenter({
      manager,
      schemesManager,
      storage,
    })

    return {
      manager,
      presenter,
    }
  }, [schemeId, schemesManager])

  const state = useSyncExternalStore(
    (listener) => detail.manager.subscribe(listener),
    () => detail.manager.getState(),
  )

  return {
    presenter: detail.presenter,
    state,
  }
}
