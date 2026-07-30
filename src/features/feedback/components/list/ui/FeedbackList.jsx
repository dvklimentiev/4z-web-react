import useFeedbackList from './useFeedbackList'
import './feedbackList.css'

export default function FeedbackList({ user, isActive, refreshKey = 0 }) {
  const { items, isLoading, error } = useFeedbackList({
    user,
    isActive,
    refreshKey,
  })

  if (!isActive) {
    return null
  }

  if (isLoading) {
    return <p className="feedback-list__message">Загрузка обращений...</p>
  }

  if (error) {
    return (
      <p className="feedback-list__message feedback-list__message--error">
        {error}
      </p>
    )
  }

  if (!items.length) {
    return <p className="feedback-list__message">У вас пока нет обращений</p>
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
            <span>Уровень: {item.level}</span>

            {item.equipmentName && (
              <span>Оборудование: {item.equipmentName}</span>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
