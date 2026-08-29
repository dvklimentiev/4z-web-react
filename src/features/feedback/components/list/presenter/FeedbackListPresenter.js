import FeedbacksFilter from '../../../model/filter'
import {
  createTranslator,
  getIntlLocale,
} from '../../../../../shared/lib/localization'

const STATE_KEYS = {
  OPEN: 'open',
  ASSIGNED: 'assigned',
  IN_PROGRESS: 'inProgress',
  PENDING_CUSTOMER: 'pendingCustomer',
  RESOLVED: 'resolved',
  CLOSED: 'closed',
}

function formatDate(value, intlLocale, fallback) {
  if (!value) {
    return fallback
  }

  const date = value instanceof Date ? value : new Date(value)

  if (Number.isNaN(date.getTime())) {
    return fallback
  }

  return new Intl.DateTimeFormat(intlLocale, {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(date)
}

export default class FeedbackListPresenter {
  constructor({ manager, feedbacksManager }) {
    this.manager = manager
    this.feedbacksManager = feedbacksManager
    this.requestId = 0
  }

  async load({ userId }) {
    const requestId = ++this.requestId
    const user = Number(userId)

    this.manager.startLoading()

    if (!Number.isInteger(user)) {
      this.manager.setError(null, 'userRequired')
      this.manager.finishLoading()
      return
    }

    try {
      const filter = new FeedbacksFilter({
        user,
        page: 0,
      })

      const feedbacks = await this.feedbacksManager.find(filter)

      if (requestId === this.requestId) {
        this.manager.setFeedbacks(feedbacks)
      }
    } catch (error) {
      if (requestId === this.requestId) {
        this.manager.setError(error, 'listLoad')
      }
    } finally {
      if (requestId === this.requestId) {
        this.manager.finishLoading()
      }
    }
  }

  cancel() {
    this.requestId += 1
  }

  createViewModels(feedbacks, locale) {
    const t = createTranslator(locale)
    const intlLocale = getIntlLocale(locale)

    return feedbacks.map((feedback, index) => {
      const stateKey = STATE_KEYS[feedback.state]

      return {
        key:
          feedback.id ??
          `${feedback.date?.getTime?.() ?? feedback.date ?? 'feedback'}-${index}`,

        id: feedback.id,

        subject:
          feedback.subject ||
          t('feedback.list.defaults.subject', {
            id: feedback.id ?? '—',
          }),

        message: feedback.message || t('feedback.list.defaults.message'),

        state: feedback.state,

        stateLabel: stateKey
          ? t(`feedback.list.states.${stateKey}`)
          : feedback.state || t('feedback.list.defaults.state'),

        dateLabel: formatDate(
          feedback.date,
          intlLocale,
          t('feedback.list.defaults.date'),
        ),

        level: feedback.level ?? '—',
        equipmentName: feedback.equipment?.name || '',
      }
    })
  }
}
