import { useState } from 'react'
import Modal from '../../../shared/ui/modal/Modal'

export default function SchemeProfileModal({
  scheme,
  onClose,
  onSave,
  title = 'Редактирование схемы',
}) {
  const [name, setName] = useState(scheme.name || '')
  const [description, setDescription] = useState(scheme.description || '')
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    if (!name.trim()) {
      setError('Введите название схемы')
      return
    }

    setIsSaving(true)
    setError('')

    try {
      await onSave({
        name: name.trim(),
        description: description.trim(),
      })
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Modal isOpen title={title} size="md">
      <form className="scheme-profile-form" onSubmit={handleSubmit}>
        <label>
          Название
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>

        <label>
          Описание
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </label>

        {error && <p className="scheme-profile-form__error">{error}</p>}

        <div className="scheme-profile-form__actions">
          <button type="button" onClick={onClose}>
            Отмена
          </button>

          <button type="submit" disabled={isSaving}>
            {isSaving ? 'Сохранение...' : 'Сохранить'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
