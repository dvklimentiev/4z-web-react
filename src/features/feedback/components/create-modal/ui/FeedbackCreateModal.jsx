import Modal from '../../../../../shared/ui/modal/Modal'
import FeedbackCreateForm from '../../create-form/ui/FeedbackCreateForm'

export default function FeedbackCreateModal({ user, unitId, onClose }) {
  return (
    <Modal isOpen title="Обратная связь" size="md">
      <FeedbackCreateForm
        user={user}
        unitId={unitId}
        onSuccess={onClose}
        onCancel={onClose}
      />
    </Modal>
  )
}
