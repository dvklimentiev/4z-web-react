import { useState, useSyncExternalStore } from 'react'
import PasswordFormFactory from '../model/PasswordFormFactory'

export default function usePasswordForm({
  profileManager,
  userId,
  onSuccess,
  onResult,
}) {
  const [form] = useState(() =>
    PasswordFormFactory.create({
      profileManager,
      userId,
      onSuccess,
      onResult,
    }),
  )

  const { manager, presenter } = form

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  return {
    state,
    presenter,
  }
}
