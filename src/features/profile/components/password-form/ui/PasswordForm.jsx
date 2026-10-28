import eyeIcon from '../../../../../assets/global/eye.svg'
import eyeClosedIcon from '../../../../../assets/global/eye-closed.svg'
import usePasswordForm from './usePasswordForm'
import './passwordForm.css'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function PasswordForm({
  profileManager,
  userId,
  onSuccess,
  onResult,
}) {
  const { t } = useTranslation()
  const { state, presenter } = usePasswordForm({
    profileManager,
    userId,
    onSuccess,
    onResult,
  })

  const passwordVisibilityLabel = state.isPasswordShown
    ? t('profile.password.actions.hide')
    : t('profile.password.actions.show')

  const repeatedPasswordVisibilityLabel = state.isRepeatedPasswordShown
    ? t('profile.password.actions.hide')
    : t('profile.password.actions.show')

  function handleSubmit(event) {
    event.preventDefault()
    presenter.submit()
  }

  return (
    <form className="password-form" onSubmit={handleSubmit}>
      <label className="password-form__field">
        <span className="password-form__label">
          {t('profile.password.fields.newPassword')}
        </span>

        <span className="password-form__control">
          <input
            type={state.isPasswordShown ? 'text' : 'password'}
            className="password-form__input"
            value={state.password}
            autoComplete="new-password"
            onChange={(event) => presenter.changePassword(event.target.value)}
          />

          <button
            type="button"
            className="password-form__visibility"
            aria-label={passwordVisibilityLabel}
            title={passwordVisibilityLabel}
            aria-pressed={state.isPasswordShown}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => presenter.togglePasswordVisibility()}
          >
            <img
              src={state.isPasswordShown ? eyeIcon : eyeClosedIcon}
              alt=""
              width="20"
              height="20"
            />
          </button>
        </span>
      </label>

      <label className="password-form__field">
        <span className="password-form__label">
          {t('profile.password.fields.repeatPassword')}
        </span>

        <span className="password-form__control">
          <input
            type={state.isRepeatedPasswordShown ? 'text' : 'password'}
            className="password-form__input"
            value={state.repeatedPassword}
            autoComplete="new-password"
            onChange={(event) =>
              presenter.changeRepeatedPassword(event.target.value)
            }
          />

          <button
            type="button"
            className="password-form__visibility"
            aria-label={repeatedPasswordVisibilityLabel}
            title={repeatedPasswordVisibilityLabel}
            aria-pressed={state.isRepeatedPasswordShown}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => presenter.toggleRepeatedPasswordVisibility()}
          >
            <img
              src={state.isRepeatedPasswordShown ? eyeIcon : eyeClosedIcon}
              alt=""
              width="20"
              height="20"
            />
          </button>
        </span>
      </label>

      <button
        type="submit"
        className="password-form__submit"
        disabled={state.isSaving}
      >
        {state.isSaving
          ? t('common.status.saving')
          : t('profile.password.actions.save')}
      </button>
    </form>
  )
}
