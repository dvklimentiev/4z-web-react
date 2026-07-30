import { useEffect, useState, useSyncExternalStore } from 'react'
import CompanyProfileFormFactory from '../model/CompanyProfileFormFactory'

export default function useCompanyProfileForm({
  connector,
  unit,
  onUnitChange,
  onResult,
}) {
  const [form] = useState(() =>
    CompanyProfileFormFactory.create({
      connector,
      unit,
      onUnitChange,
      onResult,
    }),
  )

  const { manager, presenter } = form

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  useEffect(() => {
    presenter.initialize()

    return () => {
      presenter.dispose()
    }
  }, [presenter])

  return {
    state,
    presenter,
  }
}
