import Modal from '../../../shared/ui/modal/Modal'

const labels = {
  id: 'ID',
  time: 'Дата',
  date: 'Дата',
  ca: 'Центр сертификации',
  expiry: 'Срок действия',
  type: 'Тип',
  state: 'Состояние',
  node: 'Узел',
  subject: 'Владелец',
  issuer: 'Издатель',
  serial: 'Серийный номер',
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

export default function CertificateDetailModal({ certificate, onClose }) {
  if (!certificate) {
    return null
  }

  return (
    <Modal
      isOpen
      title={`Сертификат #${certificate.id ?? ''}`}
      size="lg"
      onClose={onClose}
    >
      <dl className="certificate-detail">
        {Object.entries(certificate).map(([key, value]) => (
          <div className="certificate-detail__row" key={key}>
            <dt>{labels[key] || key}</dt>
            <dd>{formatValue(value)}</dd>
          </div>
        ))}
      </dl>
    </Modal>
  )
}
