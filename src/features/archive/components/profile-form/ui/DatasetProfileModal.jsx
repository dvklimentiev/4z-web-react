import Modal from '../../../../../shared/ui/modal/Modal'
import useDatasetProfileForm from './useDatasetProfileForm'

export default function DatasetProfileModal({
  dataset = null,
  parent = null,
  title = null,
  onClose,
  onSave,
}) {
  const { state, presenter } = useDatasetProfileForm({
    dataset,
    parent,
    onSave,
  })

  const modalTitle =
    title ??
    (dataset ? 'Редактирование набора данных' : 'Создание набора данных')

  function handleSubmit(event) {
    event.preventDefault()
    presenter.submit()
  }

  return (
    <Modal isOpen title={modalTitle} size="md">
      <form className="dataset-profile-form" onSubmit={handleSubmit}>
        {state.parentId != null && (
          <label>
            Родитель
            <span className="dataset-profile-form__parent">
              <input value={state.parentName} readOnly />

              <button
                type="button"
                title="Убрать родителя"
                aria-label="Убрать родителя"
                disabled={state.isSaving}
                onClick={() => presenter.clearParent()}
              >
                ×
              </button>
            </span>
          </label>
        )}

        <label>
          Название
          <input
            value={state.name}
            disabled={state.isSaving}
            onChange={(event) => presenter.changeName(event.target.value)}
          />
        </label>

        <label>
          Описание
          <textarea
            value={state.description}
            disabled={state.isSaving}
            onChange={(event) =>
              presenter.changeDescription(event.target.value)
            }
          />
        </label>

        {state.error && (
          <p className="dataset-profile-form__error" role="alert">
            {state.error}
          </p>
        )}

        <div className="dataset-profile-form__actions">
          <button type="button" disabled={state.isSaving} onClick={onClose}>
            Отмена
          </button>

          <button type="submit" disabled={state.isSaving}>
            {state.isSaving ? 'Сохранение...' : 'Сохранить'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
