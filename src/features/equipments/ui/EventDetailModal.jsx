import Modal from '../../../shared/ui/modal/Modal'

const labels = {
  id: 'ID',
  date: 'Время',
  time: 'Время',
  level: 'Уровень',
  message: 'Сообщение',
  qos: 'Качество обслуживания',
  source_id: 'ID источника',
  source_type: 'Тип источника',
  type: 'Тип события',
}

function formatValue(value) {
  if (value === null || value === undefined || value === '') {
    return '—'
  }

  if (typeof value === 'object') {
    return JSON.stringify(value)
  }

  return String(value)
}

export default function EventDetailModal({ event, onClose }) {
  if (!event) {
    return null
  }

  return (
    <Modal
      isOpen
      title={`Событие #${event.id ?? ''}`}
      size="lg"
      onClose={onClose}
    >
      <dl className="event-detail">
        {Object.entries(event).map(([key, value]) => (
          <div className="event-detail__row" key={key}>
            <dt>{labels[key] || key}</dt>
            <dd>{formatValue(value)}</dd>
          </div>
        ))}
      </dl>
    </Modal>
  )
}
