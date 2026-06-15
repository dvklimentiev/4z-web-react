import { useState } from 'react'
import Modal from '../../../shared/ui/modal/Modal'

export default function DatasetProfileModal({
  dataset,
  parent,
  title,
  onClose,
  onSave,
}) {
  const [name, setName] = useState(dataset?.name || '')
  const [description, setDescription] = useState(dataset?.description || '')
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')
  const [parentId, setParentId] = useState(parent?.id ?? null)
  const [parentName, setParentName] = useState(parent?.name || '')

  async function handleSubmit(event) {
    event.preventDefault()

    if (!name.trim()) {
      setError('Введите название dataset')
      return
    }

    setIsSaving(true)
    setError('')

    try {
      await onSave({
        name: name.trim(),
        description: description.trim(),
        parentId,
      })
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Modal isOpen title={title} size="md">
      <form className="dataset-profile-form" onSubmit={handleSubmit}>
        {parent?.id != null && (
          <label>
            Родитель
            <span className="dataset-profile-form__parent">
              <input value={parentName} readOnly />

              <button
                type="button"
                title="Убрать родителя"
                onClick={() => {
                  setParentId(null)
                  setParentName('')
                }}
              >
                ✖
              </button>
            </span>
          </label>
        )}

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

        {error && <p className="dataset-profile-form__error">{error}</p>}

        <div className="dataset-profile-form__actions">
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
