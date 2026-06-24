import { useState } from 'react'
import Modal from '../../../shared/ui/modal/Modal'
import './profile.css'
import { changeUserPassword, updateUserProfile } from '../api/profileApi'
import CompanyProfileForm from './CompanyProfileForm'
import ProfileResultModal from './ProfileResultModal'
import eyeIcon from '../../../assets/img/svg/eye.svg'
import eyeClosedIcon from '../../../assets/img/svg/eye-closed.svg'

function resizeAvatar(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onerror = () => reject(new Error('Не удалось прочитать изображение'))

    reader.onload = () => {
      const image = new Image()

      image.onerror = () =>
        reject(new Error('Не удалось обработать изображение'))

      image.onload = () => {
        const canvas = document.createElement('canvas')
        const context = canvas.getContext('2d')
        const size = Math.min(image.width, image.height)
        const sourceX = (image.width - size) / 2
        const sourceY = (image.height - size) / 2

        canvas.width = 90
        canvas.height = 90

        context.drawImage(image, sourceX, sourceY, size, size, 0, 0, 90, 90)

        resolve(canvas.toDataURL())
      }

      image.src = reader.result
    }

    reader.readAsDataURL(file)
  })
}

export default function ProfileModal({
  user,
  unit,
  onClose,
  onUserChange,
  onUnitChange,
}) {
  const roles = Array.isArray(user?.roles)
    ? user.roles
    : String(user?.roles || '')
        .split(',')
        .map((role) => role.trim())

  const isAdmin = Boolean(Number(user?.admin)) || roles.includes('admin')
  const [activeTab, setActiveTab] = useState('user')
  const [form, setForm] = useState({
    name: user?.name || '',
    job: user?.job || '',
    email: user?.email || '',
    company: user?.company || '',
    phone: user?.phone || '',
    avatar: user?.avatar || '',
  })

  const [savedForm, setSavedForm] = useState(form)
  const [isPasswordOpen, setIsPasswordOpen] = useState(false)
  const [password, setPassword] = useState('')
  const [repeatedPassword, setRepeatedPassword] = useState('')
  const [isPasswordShown, setIsPasswordShown] = useState(false)
  const [isRepeatedPasswordShown, setIsRepeatedPasswordShown] = useState(false)
  const [isPasswordSaving, setIsPasswordSaving] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [result, setResult] = useState(null)
  const userId = user?.uId ?? user?.id

  function handleChange(event) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function handleUserSubmit(event) {
    event.preventDefault()

    if (!userId) {
      setResult({
        type: 'error',
        message: 'Не найден идентификатор пользователя',
      })
      return
    }

    const changes = Object.fromEntries(
      Object.entries(form).filter(
        ([field, value]) => value !== savedForm[field],
      ),
    )

    if (!Object.keys(changes).length) {
      setResult({ type: 'success' })
      return
    }

    setIsSaving(true)

    try {
      const response = await updateUserProfile(userId, changes)

      if (response.state === false) {
        throw new Error('Сервер не сохранил изменения')
      }

      onUserChange?.(form)
      setSavedForm(form)
      setResult({ type: 'success' })
    } catch (requestError) {
      setResult({
        type: 'error',
        message: requestError.message,
      })
    } finally {
      setIsSaving(false)
    }
  }

  async function handleAvatarChange(event) {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    try {
      const avatar = await resizeAvatar(file)

      setForm((current) => ({
        ...current,
        avatar,
      }))
    } catch (avatarError) {
      setResult({
        type: 'error',
        message: avatarError.message,
      })
    } finally {
      event.target.value = ''
    }
  }

  async function handlePasswordSubmit(event) {
    event.preventDefault()

    if (!password) {
      setResult({
        type: 'error',
        message: 'Введите новый пароль',
      })
      return
    }

    if (password !== repeatedPassword) {
      setResult({
        type: 'error',
        message: 'Пароли не совпадают',
      })
      return
    }

    setIsPasswordSaving(true)

    try {
      const response = await changeUserPassword(userId, password)

      if (!response.changedRows && response.state === false) {
        throw new Error('Пароль не был изменён')
      }

      setPassword('')
      setRepeatedPassword('')
      setIsPasswordOpen(false)
      setIsPasswordShown(false)
      setIsRepeatedPasswordShown(false)
      setResult({ type: 'success' })
    } catch (requestError) {
      setResult({
        type: 'error',
        message: requestError.message,
      })
    } finally {
      setIsPasswordSaving(false)
    }
  }

  return (
    <>
      <Modal isOpen title="Профиль пользователя" size="lg">
        <div className="profile-modal">
          {isAdmin && (
            <div className="profile-modal__tabs">
              <button
                type="button"
                className={activeTab === 'user' ? 'is-active' : ''}
                onClick={() => setActiveTab('user')}
              >
                Пользователь
              </button>

              <button
                type="button"
                className={activeTab === 'company' ? 'is-active' : ''}
                onClick={() => setActiveTab('company')}
              >
                Организация
              </button>
            </div>
          )}

          {activeTab === 'user' && (
            <div className="profile-modal__tab-content">
              <label className="profile-modal__avatar">
                {form.avatar ? (
                  <img src={form.avatar} alt="" />
                ) : (
                  <span>{form.name.trim().charAt(0).toUpperCase() || 'U'}</span>
                )}

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                />
              </label>

              <div className="profile-modal__fields">
                <label>
                  Имя
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Должность
                  <input name="job" value={form.job} onChange={handleChange} />
                </label>

                <label>
                  Электронная почта
                  <input name="email" value={form.email} disabled />
                </label>

                <label>
                  Компания
                  <input
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Телефон
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </label>
              </div>

              {isPasswordOpen && (
                <form
                  className="profile-modal__password"
                  onSubmit={handlePasswordSubmit}
                >
                  <div className="profile-modal__password-control">
                    <input
                      type={isPasswordShown ? 'text' : 'password'}
                      placeholder="Новый пароль"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                    />

                    <button
                      type="button"
                      className="profile-modal__password-eye"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => setIsPasswordShown((value) => !value)}
                      aria-label={
                        isPasswordShown ? 'Скрыть пароль' : 'Показать пароль'
                      }
                      aria-pressed={isPasswordShown}
                      title={
                        isPasswordShown ? 'Скрыть пароль' : 'Показать пароль'
                      }
                    >
                      <img
                        src={isPasswordShown ? eyeIcon : eyeClosedIcon}
                        alt=""
                        width="20"
                        height="20"
                      />
                    </button>
                  </div>

                  <div className="profile-modal__password-control">
                    <input
                      type={isRepeatedPasswordShown ? 'text' : 'password'}
                      placeholder="Повторите пароль"
                      value={repeatedPassword}
                      onChange={(event) =>
                        setRepeatedPassword(event.target.value)
                      }
                    />

                    <button
                      type="button"
                      className="profile-modal__password-eye"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() =>
                        setIsRepeatedPasswordShown((value) => !value)
                      }
                      aria-label={
                        isRepeatedPasswordShown
                          ? 'Скрыть пароль'
                          : 'Показать пароль'
                      }
                      aria-pressed={isRepeatedPasswordShown}
                      title={
                        isRepeatedPasswordShown
                          ? 'Скрыть пароль'
                          : 'Показать пароль'
                      }
                    >
                      <img
                        src={isRepeatedPasswordShown ? eyeIcon : eyeClosedIcon}
                        alt=""
                        width="20"
                        height="20"
                      />
                    </button>
                  </div>

                  <button type="submit" disabled={isPasswordSaving}>
                    {isPasswordSaving ? 'Сохранение...' : 'Сохранить пароль'}
                  </button>
                </form>
              )}
              <div className="profile-modal__footer-actions">
                <button
                  type="button"
                  onClick={() => {
                    setIsPasswordOpen((value) => !value)
                    setIsPasswordShown(false)
                    setIsRepeatedPasswordShown(false)
                  }}
                >
                  {isPasswordOpen ? 'Скрыть пароль' : 'Изменить пароль'}
                </button>

                <button
                  type="button"
                  disabled={isSaving}
                  onClick={handleUserSubmit}
                >
                  {isSaving ? 'Сохранение...' : 'Сохранить'}
                </button>

                <button type="button" onClick={onClose}>
                  Закрыть
                </button>
              </div>
            </div>
          )}

          {isAdmin && activeTab === 'company' && (
            <div className="profile-modal__tab-content">
              <CompanyProfileForm
                unit={unit}
                onUnitChange={onUnitChange}
                onResult={setResult}
                onClose={onClose}
              />
            </div>
          )}
        </div>
      </Modal>
      <ProfileResultModal result={result} onClose={() => setResult(null)} />
    </>
  )
}
