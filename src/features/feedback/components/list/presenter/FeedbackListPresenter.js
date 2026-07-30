import FeedbacksFilter from '../../../model/filter'

const STATE_LABELS = {
  OPEN: 'Новое',
  ASSIGNED: 'Назначено',
  IN_PROGRESS: 'В работе',
  PENDING_CUSTOMER: 'Ожидает ответа',
  RESOLVED: 'Решено',
  CLOSED: 'Закрыто',
}

function formatDate(value) {
  if (!value) {
    return 'Дата не указана'
  }

  const date = value instanceof Date ? value : new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 'Дата не указана'
  }

  return new Intl.DateTimeFormat('ru-RU', {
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
      this.manager.setError('Не удалось определить пользователя')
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
        this.manager.setError(error.message || 'Не удалось загрузить обращения')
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

  createViewModels(feedbacks) {
    return feedbacks.map((feedback, index) => ({
      key:
        feedback.id ??
        `${feedback.date?.getTime?.() ?? feedback.date ?? 'feedback'}-${index}`,
      id: feedback.id,
      subject: feedback.subject || `Обращение #${feedback.id ?? '—'}`,
      message: feedback.message || 'Текст обращения отсутствует',
      state: feedback.state,
      stateLabel:
        STATE_LABELS[feedback.state] || feedback.state || 'Без статуса',
      dateLabel: formatDate(feedback.date),
      level: feedback.level ?? '—',
      equipmentName: feedback.equipment?.name || '',
    }))
  }
}
