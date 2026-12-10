import { useState } from 'react'

export default function SavedAccountRow({ account, avatar, onSelect, onRemove }) {
  const [isRemoving, setIsRemoving] = useState(false)

  function handleAnimationEnd(event) {
    if (
      event.target === event.currentTarget &&
      event.animationName === 'authAccountRemove'
    ) {
      onRemove(account.login)
    }
  }

  return (
    <div
      className={`auth-account-row${isRemoving ? ' auth-account-row--removing' : ''}`}
      onAnimationEnd={handleAnimationEnd}
    >
      <button
        type="button"
        className="auth-account"
        onClick={() => onSelect(account)}
        disabled={isRemoving}
      >
        <span className="auth-avatar">
          {avatar ? (
            <img src={avatar} alt="" />
          ) : (
            (account.name || account.login).slice(0, 1).toUpperCase()
          )}
        </span>

        <span className="auth-account__text">
          <span className="auth-account__name">
            {account.name || account.login}
          </span>
          <span className="auth-account__login">{account.login}</span>
        </span>
      </button>

      <button
        type="button"
        className="auth-account-remove"
        onClick={() => setIsRemoving(true)}
        disabled={isRemoving}
        aria-label={`Убрать ${account.login} из сохранённых аккаунтов`}
        title="Убрать из списка"
      >
        ×
      </button>
    </div>
  )
}
