import { useState } from 'react'
import {
  requestPasswordReset,
  setRecoveredPassword,
} from '../api/accountAccessApi'
import Loader from '../../../shared/ui/loader/Loader'
import backIcon from '../../../assets/img/svg/stroke-back.svg'

export default function RecoveryPasswordForm({ onBack, onSuccess }) {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [passwordRepeat, setPasswordRepeat] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function handleRequestCode(event) {
    event.preventDefault()
    setError('')

    if (!email.trim()) {
      setError('Введите адрес электронной почты')
      return
    }

    setIsLoading(true)

    try {
      await requestPasswordReset(email)
      setStep(2)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleSetPassword(event) {
    event.preventDefault()
    setError('')

    if (!code.trim()) {
      setError('Введите код подтверждения')
      return
    }

    if (password.length < 8) {
      setError('Пароль должен содержать не менее 8 символов')
      return
    }

    if (password !== passwordRepeat) {
      setError('Пароли не совпадают')
      return
    }

    setIsLoading(true)

    try {
      await setRecoveredPassword({
        email,
        code,
        password,
        passwordRepeat,
      })

      onSuccess(email)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form
      className="auth-form auth-access-form"
      onSubmit={step === 1 ? handleRequestCode : handleSetPassword}
    >
      <div className="auth-access-header">
        <button
          className="auth-back-button"
          type="button"
          onClick={onBack}
          aria-label="Вернуться к авторизации"
          title="Назад"
        >
          <img src={backIcon} alt="" />
        </button>

        <h1 className="auth-title">Восстановление доступа</h1>
      </div>

      <div className="auth-access-steps" aria-label={`Шаг ${step} из 2`}>
        <span className="auth-access-steps__item auth-access-steps__item--active" />
        <span
          className={
            step === 2
              ? 'auth-access-steps__item auth-access-steps__item--active'
              : 'auth-access-steps__item'
          }
        />
      </div>

      {step === 1 ? (
        <>
          <p className="auth-access-description">
            Введите email, указанный при регистрации. На него будет отправлен
            код подтверждения.
          </p>

          <input
            className="auth-input"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="mail@site.com"
            autoComplete="email"
            autoFocus
          />
        </>
      ) : (
        <>
          <p className="auth-access-description">
            Введите код подтверждения и установите новый пароль.
          </p>

          <input
            className="auth-input"
            type="text"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="Код подтверждения"
            autoComplete="one-time-code"
            autoFocus
          />

          <input
            className="auth-input"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Новый пароль"
            autoComplete="new-password"
          />

          <input
            className="auth-input"
            type="password"
            value={passwordRepeat}
            onChange={(event) => setPasswordRepeat(event.target.value)}
            placeholder="Повторите пароль"
            autoComplete="new-password"
          />
        </>
      )}

      {error && <div className="auth-response">{error}</div>}

      {isLoading ? (
        <Loader className="auth-access-loader" />
      ) : (
        <button className="auth-button" type="submit">
          {step === 1 ? 'Получить код' : 'Изменить пароль'}
        </button>
      )}
    </form>
  )
}
