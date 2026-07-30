import { useState, useSyncExternalStore } from 'react'
import ProfileModalFactory from '../model/ProfileModalFactory'

export default function useProfileModal({ user }) {
  const [modal] = useState(() =>
    ProfileModalFactory.create({
      user,
    }),
  )

  const { manager, presenter, userProfile } = modal

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  return {
    state,
    presenter,
    userProfile,
  }
}
