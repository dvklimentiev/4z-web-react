import { useTranslation } from '../../../shared/lib/localization'
import {
  formatDateTime,
  formatValue,
  getAdminEquipmentErrorText,
} from './equipmentPresentation'

export default function AdminEquipmentCertificates({ viewModel }) {
  const { t, intlLocale } = useTranslation()

  const { certificates, isCertificatesLoading, certificatesError } = viewModel

  const errorText = getAdminEquipmentErrorText(
    certificatesError,
    'adminEquipmentCertificatesLoad',
    t,
  )

  return (
    <div
      className="admin-equipment-certificates"
      aria-busy={isCertificatesLoading}
    >
      {errorText && (
        <div className="admin-equipment-page__error" role="alert">
          {errorText}
        </div>
      )}

      {isCertificatesLoading ? (
        <div className="admin-equipment-table__empty" role="status">
          {t('adminEquipment.certificates.states.loading')}
        </div>
      ) : certificates.length ? (
        <div className="admin-equipment-certificates__table">
          <div className="admin-equipment-certificates__head">
            <span>ID</span>
            <span>{t('adminEquipment.certificates.columns.date')}</span>
            <span>CA</span>
            <span>{t('adminEquipment.certificates.columns.validity')}</span>
            <span>{t('adminEquipment.certificates.columns.type')}</span>
            <span>{t('adminEquipment.certificates.columns.state')}</span>
          </div>

          {certificates.map((certificate, index) => (
            <div
              className="admin-equipment-certificates__row"
              key={certificate.id ?? index}
            >
              <span>{formatValue(certificate.id)}</span>
              <span>{formatDateTime(certificate.time, intlLocale)}</span>
              <span>{formatValue(certificate.ca)}</span>
              <span>{formatValue(certificate.expiry)}</span>
              <span>{formatValue(certificate.type)}</span>
              <span>{formatValue(certificate.state)}</span>
            </div>
          ))}
        </div>
      ) : !errorText ? (
        <div className="admin-equipment-table__empty">
          {t('adminEquipment.certificates.states.empty')}
        </div>
      ) : null}
    </div>
  )
}
