import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import PasswordForm from '../../password-form/ui/PasswordForm'
import useUserProfileForm from './useUserProfileForm'
import './userProfileForm.css'

export default function UserProfileForm({
  user,
  onUserChange,
  onResult,
  onClose,
}) {
  const { state, presenter, profileManager } = useUserProfileForm({
    connector: ajwsx,
    user,
    onUserChange,
    onResult,
  })

  const { profile } = state

  const formId = `user-profile-form-${profile.id ?? 'current'}`

  function handleSubmit(event) {
    event.preventDefault()
    presenter.save()
  }

  async function handleAvatarChange(event) {
    const input = event.currentTarget
    const file = input.files?.[0]

    await presenter.changeAvatar(file)

    input.value = ''
  }

  return (
    <div className="user-profile-form">
      <form
        id={formId}
        className="user-profile-form__content"
        aria-busy={state.isSaving}
        onSubmit={handleSubmit}
      >
        <div className="user-profile-form__avatar-section">
          <label className="user-profile-form__avatar">
            {profile.avatar ? (
              <img src={profile.avatar} alt="" />
            ) : (
              <span>{presenter.getInitials()}</span>
            )}

            <input
              type="file"
              accept="image/*"
              disabled={state.isAvatarProcessing}
              onChange={handleAvatarChange}
            />
          </label>

          {profile.avatar && (
            <button
              type="button"
              className="user-profile-form__avatar-remove"
              disabled={state.isAvatarProcessing || state.isSaving}
              onClick={() => presenter.removeAvatar()}
            >
              Удалить фото
            </button>
          )}
        </div>

        <div className="user-profile-form__fields">
          <label>
            Имя
            <input
              name="name"
              value={profile.name}
              onChange={(event) =>
                presenter.changeField('name', event.target.value)
              }
            />
          </label>

          <label>
            Должность
            <input
              name="job"
              value={profile.job}
              onChange={(event) =>
                presenter.changeField('job', event.target.value)
              }
            />
          </label>

          <label>
            Электронная почта
            <input name="email" value={profile.email} disabled />
          </label>

          <label>
            Телефон
            <input
              name="phone"
              value={profile.phone}
              onChange={(event) =>
                presenter.changeField('phone', event.target.value)
              }
            />
          </label>
        </div>
      </form>

      {state.isPasswordOpen && (
        <PasswordForm
          profileManager={profileManager}
          userId={profile.id}
          onSuccess={() => presenter.closePasswordForm()}
          onResult={onResult}
        />
      )}

      <div className="user-profile-form__actions">
        <button
          type="button"
          className="user-profile-form__password-toggle"
          onClick={() => presenter.togglePasswordForm()}
        >
          {state.isPasswordOpen ? 'Скрыть пароль' : 'Изменить пароль'}
        </button>

        <button
          type="submit"
          form={formId}
          className="user-profile-form__save"
          disabled={state.isSaving || state.isAvatarProcessing}
        >
          {state.isSaving ? 'Сохранение...' : 'Сохранить'}
        </button>

        <button
          type="button"
          className="user-profile-form__close"
          onClick={onClose}
        >
          Закрыть
        </button>
      </div>
    </div>
  )
}
