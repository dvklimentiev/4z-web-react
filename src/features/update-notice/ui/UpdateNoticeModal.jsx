import { useState } from 'react'
import Modal from '../../../shared/ui/modal/Modal'
import './updateNotice.css'

export default function UpdateNoticeModal({
  version,
  changes = [],
  onClose,
  onDetails,
}) {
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
      title={`Обновление ${version}`}
      size="md"
      onClose={handleClose}
      showDefaultAction={false}
    >
      <div className="update-notice">
        <div className="update-notice__content">
          <p className="update-notice__description">В этой версии:</p>

          <ol className="update-notice__changes">
            {changes.map((change, index) => (
              <li key={`${version}-${index}`}>{change.title}.</li>
            ))}
          </ol>
        </div>

        <label className="update-notice__checkbox">
          <input
            type="checkbox"
            checked={doNotShowAgain}
            onChange={(event) => setDoNotShowAgain(event.target.checked)}
          />

          <span>Не показывать снова для этой версии</span>
        </label>

        <div className="update-notice__actions">
          <button
            type="button"
            className="update-notice__close"
            onClick={handleClose}
          >
            Закрыть
          </button>

          <button
            type="button"
            className="ui-modal__button"
            onClick={handleDetails}
          >
            Подробнее
          </button>
        </div>
      </div>
    </Modal>
  )
}
