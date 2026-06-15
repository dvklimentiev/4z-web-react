import { useEffect, useState } from 'react'
import Modal from '../../../shared/ui/modal/Modal'
import { fetchEquipments } from '../../equipments/api/equipmentsApi'
import { sendFeedback } from '../api/feedbackApi'
import './feedback.css'

export default function FeedbackModal({ user, unitId, onClose }) {
  const [equipments, setEquipments] = useState([])
  const [form, setForm] = useState({
    device: '',
    reason: 'malfunction',
    subject: '',
    message: '',
  })
  const [isLoading, setIsLoading] = useState(true)
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchEquipments(unitId)
      .then(setEquipments)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setIsLoading(false))
  }, [unitId])

  function handleChange(event) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!form.subject.trim()) {
      setError('Введите тему обращения')
      return
    }

    if (!form.message.trim()) {
      setError('Введите текст сообщения')
      return
    }

    const equipment = equipments.find((item) => String(item.id) === form.device)

    setIsSending(true)

    try {
      await sendFeedback({
        device: form.device || null,
        uin: equipment?.uid || equipment?.uin || '',
        reason: form.reason,
        subject: form.subject.trim(),
        message: form.message.trim(),
        name: user?.name || '',
        mail: user?.email || '',
        phone: user?.phone || '',
      })

      onClose()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsSending(false)
    }
  }

  return (
    <Modal isOpen title="Обратная связь" size="md">
      <form className="feedback-form" onSubmit={handleSubmit}>
        <label>
          Оборудование
          <select
            name="device"
            value={form.device}
            onChange={handleChange}
            disabled={isLoading}
          >
            <option value="">
              {isLoading ? 'Загрузка...' : 'Без привязки к оборудованию'}
            </option>

            {equipments.map((equipment) => (
              <option key={equipment.id} value={equipment.id}>
                {equipment.name || `Оборудование #${equipment.id}`}
                {equipment.model_name ? ` [${equipment.model_name}]` : ''}
              </option>
            ))}
          </select>
        </label>

        <label>
          Причина обращения
          <select name="reason" value={form.reason} onChange={handleChange}>
            <option value="malfunction">Неисправность оборудования</option>
            <option value="maintenance">Техническое обслуживание</option>
            <option value="consultation">Консультация</option>
            <option value="other">Иное</option>
          </select>
        </label>

        <label>
          Тема
          <input name="subject" value={form.subject} onChange={handleChange} />
        </label>

        <label>
          Сообщение
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
          />
        </label>

        {error && <p className="feedback-form__error">{error}</p>}

        <div className="feedback-form__actions">
          <button type="button" onClick={onClose}>
            Отмена
          </button>

          <button type="submit" disabled={isSending}>
            {isSending ? 'Отправка...' : 'Отправить'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
