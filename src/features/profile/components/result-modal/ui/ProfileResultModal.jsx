import successIcon from '../../../../../assets/img/svg/folder-check-svgrepo-com.svg'
import errorIcon from '../../../../../assets/img/svg/folder-xmark-svgrepo-com.svg'
import Modal from '../../../../../shared/ui/modal/Modal'
import './profileResultModal.css'

export default function ProfileResultModal({ result, onClose }) {
  if (!result) {
    return null
  }

  const isSuccess = result.type === 'success'

  return (
    <Modal isOpen size="sm" onClose={onClose}>
      <div
        className="profile-result-modal"
        role={isSuccess ? 'status' : 'alert'}
      >
        <img
          src={isSuccess ? successIcon : errorIcon}
          alt=""
          className="profile-result-modal__icon"
        />

        <h3 className="profile-result-modal__title">
          {isSuccess ? 'Сохранено' : 'Ошибка'}
        </h3>

        {!isSuccess && result.message && (
          <p className="profile-result-modal__message">{result.message}</p>
        )}
      </div>
    </Modal>
  )
}
