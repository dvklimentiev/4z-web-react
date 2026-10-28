import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import Loader from '../../../../../shared/ui/loader/Loader'
import useCompanyProfileForm from './useCompanyProfileForm'
import './companyProfileForm.css'
import { useTranslation } from '../../../../../shared/lib/localization'

const FIELDS = [
  ['name', 'profile.company.fields.name'],
  ['fullName', 'profile.company.fields.fullName'],
  ['inn', 'profile.company.fields.inn'],
  ['kpp', 'profile.company.fields.kpp'],
  ['ogrn', 'profile.company.fields.ogrn'],
  ['email', 'profile.company.fields.email', 'email'],
  ['phone', 'profile.company.fields.phone'],
  ['address', 'profile.company.fields.address'],
  ['contactName', 'profile.company.fields.contactName'],
  ['website', 'profile.company.fields.website', 'url'],
]

const LOAD_ERROR_KEYS = {
  load: 'profile.company.errors.load',
  companyNotFound: 'profile.company.errors.notFound',
}

export default function CompanyProfileForm({
  unit,
  onUnitChange,
  onResult,
  onClose,
}) {
  const { t } = useTranslation()
  const { state, presenter } = useCompanyProfileForm({
    connector: ajwsx,
    unit,
    onUnitChange,
    onResult,
  })

  const errorText = state.error
    ? state.error.message ||
      t(LOAD_ERROR_KEYS[state.error.code] || LOAD_ERROR_KEYS.load)
    : ''

  function handleSubmit(event) {
    event.preventDefault()
    presenter.save()
  }

  if (state.isLoading) {
    return <Loader className="company-profile-editor__loader" />
  }

  if (errorText) {
    return (
      <div className="company-profile-editor__status">
        <p role="alert">{errorText}</p>

        <div className="company-profile-editor__actions">
          <button type="button" onClick={() => presenter.load()}>
            {t('common.actions.retry')}
          </button>

          <button type="button" onClick={onClose}>
            {t('common.actions.close')}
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
        {FIELDS.map(([name, labelKey, type = 'text']) => (
          <label key={name}>
            {t(labelKey)}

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
          {t('profile.company.fields.comment')}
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
          {state.isSaving
            ? t('common.status.saving')
            : t('common.actions.save')}
        </button>

        <button type="button" onClick={onClose}>
          {t('common.actions.close')}
        </button>
      </div>
    </form>
  )
}
