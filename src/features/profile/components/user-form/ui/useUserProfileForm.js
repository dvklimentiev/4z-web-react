import { useState, useSyncExternalStore } from 'react'
import UserProfileFormFactory from '../model/UserProfileFormFactory'

export default function useUserProfileForm({
  connector,
  user,
  onUserChange,
  onResult,
}) {
  const [form] = useState(() =>
    UserProfileFormFactory.create({
      connector,
      user,
      onUserChange,
      onResult,
    }),
  )

  const { manager, presenter, profileManager } = form

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  return {
    state,
    presenter,
    profileManager,
  }
}
