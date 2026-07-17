import Modal from '../../../../../shared/ui/modal/Modal'
import useSchemeProfileForm from './useSchemeProfileForm'

export default function SchemeProfileModal({
  scheme,
  onClose,
  onSave,
  title = 'Редактирование схемы',
}) {
  const { state, presenter } = useSchemeProfileForm({
    scheme,
    onSave,
  })

  function handleSubmit(event) {
    event.preventDefault()
    presenter.submit()
  }

  return (
    <Modal isOpen title={title} size="md">
      <form className="scheme-profile-form" onSubmit={handleSubmit}>
        <label>
          Название
          <input
            value={state.name}
            onChange={(event) => presenter.changeName(event.target.value)}
          />
        </label>

        <label>
          Описание
          <textarea
            value={state.description}
            onChange={(event) =>
              presenter.changeDescription(event.target.value)
            }
          />
        </label>

        {state.error && (
          <p className="scheme-profile-form__error">{state.error}</p>
        )}

        <div className="scheme-profile-form__actions">
          <button type="button" onClick={onClose} disabled={state.isSaving}>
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
