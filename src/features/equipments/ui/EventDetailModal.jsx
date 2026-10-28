import Modal from '../../../shared/ui/modal/Modal'
import { useTranslation } from '../../../shared/lib/localization'

const labelKeys = {
  id: 'equipment.detail.event.fields.id',
  date: 'equipment.detail.event.fields.time',
  time: 'equipment.detail.event.fields.time',
  level: 'equipment.detail.event.fields.level',
  message: 'equipment.detail.event.fields.message',
  qos: 'equipment.detail.event.fields.qualityOfService',
  source_id: 'equipment.detail.event.fields.sourceId',
  source_type: 'equipment.detail.event.fields.sourceType',
  type: 'equipment.detail.event.fields.eventType',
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
  const { t } = useTranslation()
  if (!event) {
    return null
  }

  return (
    <Modal
      isOpen
      title={t('equipment.detail.event.title', {
        id: event.id ?? '',
      })}
      size="lg"
      onClose={onClose}
    >
      <dl className="event-detail">
        {Object.entries(event).map(([key, value]) => (
          <div className="event-detail__row" key={key}>
            <dt>{labelKeys[key] ? t(labelKeys[key]) : key}</dt>
            <dd>{formatValue(value)}</dd>
          </div>
        ))}
      </dl>
    </Modal>
  )
}
