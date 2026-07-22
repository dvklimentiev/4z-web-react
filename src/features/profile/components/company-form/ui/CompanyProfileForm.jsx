import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import Loader from '../../../../../shared/ui/loader/Loader'
import useCompanyProfileForm from './useCompanyProfileForm'
import './companyProfileForm.css'

const FIELDS = [
  ['name', 'Наименование организации'],
  ['fullName', 'Полное наименование'],
  ['inn', 'ИНН'],
  ['kpp', 'КПП'],
  ['ogrn', 'ОГРН'],
  ['email', 'Электронная почта', 'email'],
  ['phone', 'Телефон'],
  ['address', 'Адрес для корреспонденции'],
  ['contactName', 'Контактное лицо'],
  ['website', 'URL', 'url'],
]

export default function CompanyProfileForm({
  unit,
  onUnitChange,
  onResult,
  onClose,
}) {
  const { state, presenter } = useCompanyProfileForm({
    connector: ajwsx,
    unit,
    onUnitChange,
    onResult,
  })

  function handleSubmit(event) {
    event.preventDefault()
    presenter.save()
  }

  if (state.isLoading) {
    return <Loader className="company-profile-editor__loader" />
  }

  if (state.error) {
    return (
      <div className="company-profile-editor__status">
        <p>{state.error}</p>

        <div className="company-profile-editor__actions">
          <button type="button" onClick={() => presenter.load()}>
            Повторить
          </button>

          <button type="button" onClick={onClose}>
            Закрыть
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      className="company-profile-editor"
      aria-busy={state.isSaving}
      onSubmit={handleSubmit}
    >
      <div className="company-profile-editor__fields">
        {FIELDS.map(([name, label, type = 'text']) => (
          <label key={name}>
            {label}

            <input
              type={type}
              name={name}
              value={state.profile[name]}
              onChange={(event) =>
                presenter.changeField(name, event.target.value)
              }
            />
          </label>
        ))}

        <label className="company-profile-editor__comment">
          Комментарий
          <textarea
            name="comment"
            value={state.profile.comment}
            onChange={(event) =>
              presenter.changeField('comment', event.target.value)
            }
          />
        </label>
      </div>

      <div className="company-profile-editor__actions">
        <button type="submit" disabled={state.isSaving}>
          {state.isSaving ? 'Сохранение...' : 'Сохранить'}
        </button>

        <button type="button" onClick={onClose}>
          Закрыть
        </button>
      </div>
    </form>
  )
}
