import eyeIcon from '../../../../../assets/img/svg/eye.svg'
import eyeClosedIcon from '../../../../../assets/img/svg/eye-closed.svg'
import usePasswordForm from './usePasswordForm'
import './passwordForm.css'

export default function PasswordForm({
  profileManager,
  userId,
  onSuccess,
  onResult,
}) {
  const { state, presenter } = usePasswordForm({
    profileManager,
    userId,
    onSuccess,
    onResult,
  })

  function handleSubmit(event) {
    event.preventDefault()
    presenter.submit()
  }

  return (
    <form className="password-form" onSubmit={handleSubmit}>
      <label className="password-form__field">
        <span className="password-form__label">Новый пароль</span>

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
            aria-label={
              state.isPasswordShown ? 'Скрыть пароль' : 'Показать пароль'
            }
            aria-pressed={state.isPasswordShown}
            title={state.isPasswordShown ? 'Скрыть пароль' : 'Показать пароль'}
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
        <span className="password-form__label">Повторите пароль</span>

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
            aria-label={
              state.isRepeatedPasswordShown
                ? 'Скрыть пароль'
                : 'Показать пароль'
            }
            aria-pressed={state.isRepeatedPasswordShown}
            title={
              state.isRepeatedPasswordShown
                ? 'Скрыть пароль'
                : 'Показать пароль'
            }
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
        {state.isSaving ? 'Сохранение...' : 'Сохранить пароль'}
      </button>
    </form>
  )
}
