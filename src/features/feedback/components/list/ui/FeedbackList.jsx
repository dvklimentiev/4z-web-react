import useFeedbackList from './useFeedbackList'
import './feedbackList.css'
import { useTranslation } from '../../../../../shared/lib/localization'

const LIST_ERROR_KEYS = {
  userRequired: 'feedback.errors.userRequired',
  listLoad: 'feedback.errors.listLoad',
  request: 'feedback.errors.request',
}

export default function FeedbackList({ user, isActive, refreshKey = 0 }) {
  const { t } = useTranslation()
  const { items, isLoading, error } = useFeedbackList({
    user,
    isActive,
    refreshKey,
  })
  const errorText = error
    ? error.message ||
      t(LIST_ERROR_KEYS[error.code] || LIST_ERROR_KEYS.listLoad)
    : ''

  if (!isActive) {
    return null
  }

  if (isLoading) {
    return (
      <p className="feedback-list__message">{t('feedback.list.loading')}</p>
    )
  }

  if (errorText) {
    return (
      <p className="feedback-list__message feedback-list__message--error">
        {errorText}
      </p>
    )
  }

  if (!items.length) {
    return <p className="feedback-list__message">{t('feedback.list.empty')}</p>
  }

  return (
    <ul className="feedback-list">
      {items.map((item) => (
        <li key={item.key} className="feedback-list__item">
          <div className="feedback-list__header">
            <strong>{item.subject}</strong>

            <span className="feedback-list__state">{item.stateLabel}</span>
          </div>

          <p className="feedback-list__text">{item.message}</p>

          <div className="feedback-list__meta">
            <span>№ {item.id ?? '—'}</span>
            <span>{item.dateLabel}</span>
            <span>
              {t('feedback.list.meta.level', {
                level: item.level,
              })}
            </span>

            {item.equipmentName && (
              <span>
                {t('feedback.list.meta.equipment', {
                  name: item.equipmentName,
                })}
              </span>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
