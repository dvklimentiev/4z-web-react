import { useEffect, useMemo, useSyncExternalStore } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import FeedbacksManager from '../../../model/manager'
import FeedbackRemoteAPI from '../../../model/remoteAPI'
import FeedbackListManager from '../model/FeedbackListManager'
import FeedbackListPresenter from '../presenter/FeedbackListPresenter'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function useFeedbackList({ user, isActive, refreshKey }) {
  const { locale } = useTranslation()
  const manager = useMemo(() => new FeedbackListManager(), [])

  const feedbacksManager = useMemo(
    () => new FeedbacksManager(new FeedbackRemoteAPI(ajwsx)),
    [],
  )

  const presenter = useMemo(
    () =>
      new FeedbackListPresenter({
        manager,
        feedbacksManager,
      }),
    [manager, feedbacksManager],
  )

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  const userId = user?.uId ?? user?.id

  useEffect(() => {
    if (!isActive) {
      presenter.cancel()
      return undefined
    }

    presenter.load({
      userId,
    })

    return () => {
      presenter.cancel()
    }
  }, [presenter, isActive, refreshKey, userId])

  const items = useMemo(
    () => presenter.createViewModels(state.feedbacks, locale),
    [presenter, state.feedbacks, locale],
  )

  return {
    items,
    isLoading: state.isLoading,
    error: state.error,
  }
}
