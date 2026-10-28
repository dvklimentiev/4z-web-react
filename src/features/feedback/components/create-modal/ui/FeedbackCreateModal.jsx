import { useState } from 'react'
import Modal from '../../../../../shared/ui/modal/Modal'
import FeedbackCreateForm from '../../create-form/ui/FeedbackCreateForm'
import FeedbackList from '../../list/ui/FeedbackList'
import './feedbackCreateModal.css'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function FeedbackCreateModal({ user, unitId, onClose }) {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState('create')

  const [listRevision, setListRevision] = useState(0)

  function handleFeedbackCreated() {
    setListRevision((current) => current + 1)
    setActiveTab('mine')
  }

  return (
    <Modal
      isOpen
      title={t('feedback.title')}
      size="lg"
      onClose={onClose}
      showDefaultAction={false}
    >
      <div className="feedback-modal-view">
        <div
          className="feedback-modal-view__tabs"
          role="tablist"
          aria-label={t('feedback.tabs.ariaLabel')}
        >
          <button
            id="feedback-create-tab"
            type="button"
            role="tab"
            aria-selected={activeTab === 'create'}
            aria-controls="feedback-create-panel"
            className={activeTab === 'create' ? 'is-active' : ''}
            onClick={() => setActiveTab('create')}
          >
            {t('feedback.tabs.create')}
          </button>

          <button
            id="feedback-list-tab"
            type="button"
            role="tab"
            aria-selected={activeTab === 'mine'}
            aria-controls="feedback-list-panel"
            className={activeTab === 'mine' ? 'is-active' : ''}
            onClick={() => setActiveTab('mine')}
          >
            {t('feedback.tabs.mine')}
          </button>
        </div>

        <div
          id="feedback-create-panel"
          role="tabpanel"
          aria-labelledby="feedback-create-tab"
          hidden={activeTab !== 'create'}
        >
          <FeedbackCreateForm
            user={user}
            unitId={unitId}
            onSuccess={handleFeedbackCreated}
            onCancel={onClose}
          />
        </div>

        <div
          id="feedback-list-panel"
          role="tabpanel"
          aria-labelledby="feedback-list-tab"
          hidden={activeTab !== 'mine'}
        >
          <FeedbackList
            user={user}
            isActive={activeTab === 'mine'}
            refreshKey={listRevision}
          />
        </div>
      </div>
    </Modal>
  )
}
