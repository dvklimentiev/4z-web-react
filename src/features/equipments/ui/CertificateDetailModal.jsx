import Modal from '../../../shared/ui/modal/Modal'
import { useTranslation } from '../../../shared/lib/localization'

const labelKeys = {
  id: 'equipment.detail.certificate.fields.id',
  time: 'equipment.detail.certificate.fields.date',
  date: 'equipment.detail.certificate.fields.date',
  ca: 'equipment.detail.certificate.fields.certificateAuthority',
  expiry: 'equipment.detail.certificate.fields.expiry',
  type: 'equipment.detail.certificate.fields.type',
  state: 'equipment.detail.certificate.fields.state',
  node: 'equipment.detail.certificate.fields.node',
  subject: 'equipment.detail.certificate.fields.subject',
  issuer: 'equipment.detail.certificate.fields.issuer',
  serial: 'equipment.detail.certificate.fields.serialNumber',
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
  const { t } = useTranslation()
  if (!certificate) {
    return null
  }

  return (
    <Modal
      isOpen
      title={t('equipment.detail.certificate.title', {
        id: certificate.id ?? '',
      })}
      size="lg"
      onClose={onClose}
    >
      <dl className="certificate-detail">
        {Object.entries(certificate).map(([key, value]) => (
          <div className="certificate-detail__row" key={key}>
            <dt>{labelKeys[key] ? t(labelKeys[key]) : key}</dt>
            <dd>{formatValue(value)}</dd>
          </div>
        ))}
      </dl>
    </Modal>
  )
}
