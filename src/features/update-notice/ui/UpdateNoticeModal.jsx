import { useState } from 'react'
import Modal from '../../../shared/ui/modal/Modal'
import './updateNotice.css'
import {
  getLocalizedText,
  useTranslation,
} from '../../../shared/lib/localization'

export default function UpdateNoticeModal({
  version,
  changes = [],
  onClose,
  onDetails,
}) {
  const { locale, t } = useTranslation()
  const [doNotShowAgain, setDoNotShowAgain] = useState(false)

  function handleClose() {
    onClose?.(doNotShowAgain)
  }

  function handleDetails() {
    onDetails?.(doNotShowAgain)
  }

  return (
    <Modal
      isOpen
      title={t('release.notice.title', { version })}
      size="md"
      onClose={handleClose}
      showDefaultAction={false}
    >
      <div className="update-notice">
        <div className="update-notice__content">
          <p className="update-notice__description">
            {t('release.notice.description')}
          </p>

          <ol className="update-notice__changes">
            {changes.map((change, index) => (
              <li key={`${version}-${index}`}>
                {getLocalizedText(change.title, locale)}.
              </li>
            ))}
          </ol>
        </div>

        <label className="update-notice__checkbox">
          <input
            type="checkbox"
            checked={doNotShowAgain}
            onChange={(event) => setDoNotShowAgain(event.target.checked)}
          />

          <span>{t('release.notice.doNotShowAgain')}</span>
        </label>

        <div className="update-notice__actions">
          <button
            type="button"
            className="update-notice__close"
            onClick={handleClose}
          >
            {t('common.actions.close')}
          </button>

          <button
            type="button"
            className="ui-modal__button"
            onClick={handleDetails}
          >
            {t('release.notice.details')}
          </button>
        </div>
      </div>
    </Modal>
  )
}
