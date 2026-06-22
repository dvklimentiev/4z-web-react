import { useState } from 'react'
import { registerUser } from '../api/accountAccessApi'
import Loader from '../../../shared/ui/loader/Loader'
import backIcon from '../../../assets/img/svg/stroke-back.svg'
import eyeIcon from '../../../assets/img/svg/eye.svg'
import eyeClosedIcon from '../../../assets/img/svg/eye-closed.svg'

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

function getPasswordStrength(password) {
  let score = 0

  if (password.length >= 8) score += 1
  if (/[a-zа-яё]/.test(password) && /[A-ZА-ЯЁ]/.test(password)) score += 1
  if (/\d/.test(password)) score += 1
  if (/[^a-zA-Zа-яА-ЯёЁ0-9]/.test(password)) score += 1

  return score
}

const strengthLabels = [
  'Введите пароль',
  'Слабый',
  'Средний',
  'Хороший',
  'Надёжный',
]

export default function RegistrationForm({ onBack, onSuccess }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    email: '',
    password: '',
    passwordRepeat: '',
    name: '',
    phone: '',
    company: '',
    website: '',
    token: '',
  })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isPasswordShown, setIsPasswordShown] = useState(false)
  const [isPasswordRepeatShown, setIsPasswordRepeatShown] = useState(false)
  const [isEmailTouched, setIsEmailTouched] = useState(false)

  const emailIsValid = isValidEmail(form.email)
  const passwordStrength = getPasswordStrength(form.password)

  function handleChange(event) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function handleBack() {
    setError('')

    if (step === 2) {
      setStep(1)
      return
    }

    onBack()
  }

  function handleNext(event) {
    event.preventDefault()
    setError('')
    setIsEmailTouched(true)

    if (!form.email.trim()) {
      setError('Введите адрес электронной почты')
      return
    }

    if (!emailIsValid) {
      setError('Укажите корректный адрес электронной почты')
      return
    }

    if (form.password.length < 8) {
      setError('Пароль должен содержать не менее 8 символов')
      return
    }

    if (form.password !== form.passwordRepeat) {
      setError('Пароли не совпадают')
      return
    }

    setStep(2)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!form.name.trim()) {
      setError('Введите имя')
      return
    }

    if (!form.phone.trim()) {
      setError('Введите номер телефона')
      return
    }

    if (!form.company.trim()) {
      setError('Введите название организации')
      return
    }

    setIsLoading(true)

    try {
      await registerUser(form)

      onSuccess({
        login: form.email.trim(),
        password: form.password,
      })
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form
      className="auth-form auth-access-form"
      onSubmit={step === 1 ? handleNext : handleSubmit}
    >
      <div className="auth-access-header">
        <button
          className="auth-back-button"
          type="button"
          onClick={handleBack}
          aria-label="Назад"
          title="Назад"
        >
          <img src={backIcon} alt="" />
        </button>

        <h1 className="auth-title">Создание аккаунта</h1>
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
          <input
            className={
              isEmailTouched && !emailIsValid
                ? 'auth-input auth-input--invalid'
                : 'auth-input'
            }
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            onBlur={() => setIsEmailTouched(true)}
            placeholder="mail@site.com"
            autoComplete="email"
            aria-invalid={isEmailTouched && !emailIsValid}
            autoFocus
          />

          {isEmailTouched && form.email && !emailIsValid && (
            <small className="auth-field-error">
              Укажите корректный адрес электронной почты
            </small>
          )}

          <div className="auth-password-control">
            <input
              className="auth-input auth-input--password"
              type={isPasswordShown ? 'text' : 'password'}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Пароль"
              autoComplete="new-password"
            />

            <button
              className="auth-password-toggle"
              type="button"
              onClick={() => setIsPasswordShown((current) => !current)}
              aria-label={isPasswordShown ? 'Скрыть пароль' : 'Показать пароль'}
            >
              <img src={isPasswordShown ? eyeIcon : eyeClosedIcon} alt="" />
            </button>
          </div>

          <div className="auth-password-control">
            <input
              className="auth-input auth-input--password"
              type={isPasswordRepeatShown ? 'text' : 'password'}
              name="passwordRepeat"
              value={form.passwordRepeat}
              onChange={handleChange}
              placeholder="Повторите пароль"
              autoComplete="new-password"
            />

            <button
              className="auth-password-toggle"
              type="button"
              onClick={() => setIsPasswordRepeatShown((current) => !current)}
              aria-label={
                isPasswordRepeatShown ? 'Скрыть пароль' : 'Показать пароль'
              }
            >
              <img
                src={isPasswordRepeatShown ? eyeIcon : eyeClosedIcon}
                alt=""
              />
            </button>
          </div>

          <div
            className="auth-password-strength"
            data-strength={passwordStrength}
          >
            <div className="auth-password-strength__track">
              <span />
            </div>

            <div className="auth-password-strength__text">
              <span>Сложность пароля</span>
              <strong>{strengthLabels[passwordStrength]}</strong>
            </div>
          </div>
        </>
      ) : (
        <>
          <input
            className="auth-input"
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Ваше имя"
            autoComplete="name"
            autoFocus
          />

          <input
            className="auth-input"
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+7 (999) 999-99-99"
            autoComplete="tel"
          />

          <input
            className="auth-input"
            type="text"
            name="company"
            value={form.company}
            onChange={handleChange}
            placeholder="Название организации"
            autoComplete="organization"
          />
        </>
      )}

      {error && <div className="auth-response">{error}</div>}

      {isLoading ? (
        <Loader className="auth-access-loader" />
      ) : (
        <button className="auth-button" type="submit">
          {step === 1 ? 'Далее' : 'Создать аккаунт'}
        </button>
      )}
    </form>
  )
}
