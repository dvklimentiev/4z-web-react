import Modal from '../../../shared/ui/modal/Modal'
import successIcon from '../../../assets/img/svg/folder-check-svgrepo-com.svg'
import errorIcon from '../../../assets/img/svg/folder-xmark-svgrepo-com.svg'

export default function ProfileResultModal({ result, onClose }) {
  if (!result) {
    return null
  }

  const isSuccess = result.type === 'success'

  return (
    <Modal isOpen size="sm" onClose={onClose}>
      <div className="profile-result">
        <img
          src={isSuccess ? successIcon : errorIcon}
          alt=""
          className="profile-result__icon"
        />

        <h3>{isSuccess ? 'Сохранено' : 'Ошибка'}</h3>

        {!isSuccess && result.message && (
          <p className="profile-result__message">{result.message}</p>
        )}
      </div>
    </Modal>
  )
}
