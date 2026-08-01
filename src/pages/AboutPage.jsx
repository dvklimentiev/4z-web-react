import { useCallback } from 'react'
import { ajwsx } from '../legacy/core/networkLayer/wss'
import { getAuthData } from '../features/auth/model/authStorage'
import { getAuthUnitId } from '../features/auth/model/authSelectors'
import { AboutView, useAbout } from '../features/about'

export default function AboutPage() {
  const authData = getAuthData()
  const unitId = getAuthUnitId(authData)

  const { state, presenter } = useAbout({
    connector: ajwsx,
    unitId,
  })

  const handleReload = useCallback(() => {
    presenter.reload()
  }, [presenter])

  return <AboutView state={state} onReload={handleReload} />
}
