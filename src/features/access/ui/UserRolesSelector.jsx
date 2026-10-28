import { useEffect, useRef } from 'react'
import { useTranslation } from '../../../shared/lib/localization'

import './userRoles.css'

export default function UserRolesSelector({ viewModel, disabledReasonKey }) {
  const { t } = useTranslation()

  const {
    options,
    selectedRoles,
    isLoading,
    error,
    isSaving,
    canManage,
    canSave,
    needsReload,
    feedback,
    noticeKey,
    toggleRole,
    reload,
    save,
  } = viewModel

  const dropdownRef = useRef(null)

  useEffect(() => {
    function handleOutsidePointerDown(event) {
      const dropdown = dropdownRef.current

      if (dropdown && !dropdown.contains(event.target)) {
        dropdown.open = false
      }
    }

    document.addEventListener('pointerdown', handleOutsidePointerDown, true)

    return () => {
      document.removeEventListener(
        'pointerdown',
        handleOutsidePointerDown,
        true,
      )
    }
  }, [])

  const hintKey = disabledReasonKey || noticeKey

  const errorText = error
    ? error.code === 1410
      ? t('accessUserRoles.errors.denied')
      : error.code === 'INVALID_USER_ID'
        ? t('accessUserRoles.errors.invalidUser')
        : error.message || t('accessUserRoles.errors.load')
    : ''

  function handleBlur(event) {
    const nextTarget = event.relatedTarget

    if (nextTarget && !event.currentTarget.contains(nextTarget)) {
      event.currentTarget.open = false
    }
  }

  function handleKeyDown(event) {
    if (event.key !== 'Escape') return

    event.preventDefault()
    event.stopPropagation()

    event.currentTarget.open = false
    event.currentTarget.querySelector('summary')?.focus()
  }

  return (
    <fieldset className="user-roles-field">
      <legend>{t('accessUserRoles.title')}</legend>

      {isLoading && <p role="status">{t('common.status.loading')}</p>}

      {error && (
        <p role="alert" className="user-roles-field__error">
          {errorText}
        </p>
      )}

      {!isLoading && !error && !needsReload && (
        <>
          <details
            ref={dropdownRef}
            className="user-roles-field__dropdown"
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
          >
            <summary>
              <span>
                {selectedRoles.length
                  ? t('accessUserRoles.selected', {
                      count: selectedRoles.length,
                    })
                  : t('accessUserRoles.choose')}
              </span>

              <svg
                className="user-roles-field__arrow"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>

            <div className="user-roles-field__menu">
              {options.length === 0 && <p>{t('accessUserRoles.empty')}</p>}

              {options.map((role) => (
                <label key={role.id} className="user-roles-field__option">
                  <input
                    type="checkbox"
                    checked={role.selected}
                    disabled={!role.canToggle}
                    onChange={() => toggleRole(role.id)}
                  />

                  <span>
                    <strong>{role.name}</strong>
                    <small>
                      {role.unit === null
                        ? t('accessRoles.system')
                        : t('accessRoles.tenant', { unit: role.unit })}
                    </small>
                  </span>
                </label>
              ))}
            </div>
          </details>

          {selectedRoles.length > 0 ? (
            <ul
              className="user-roles-field__selected"
              aria-label={t('accessUserRoles.title')}
            >
              {selectedRoles.map((role) => (
                <li key={role.id}>{role.name}</li>
              ))}
            </ul>
          ) : (
            <p className="user-roles-field__hint">
              {t('accessUserRoles.none')}
            </p>
          )}
        </>
      )}

      {hintKey && <p className="user-roles-field__hint">{t(hintKey)}</p>}

      {feedback && (
        <p
          role={feedback.kind === 'error' ? 'alert' : 'status'}
          className={
            feedback.kind === 'error'
              ? 'user-roles-field__error'
              : 'user-roles-field__success'
          }
        >
          {t(feedback.messageKey)}
        </p>
      )}

      <div className="user-roles-field__actions">
        <button type="button" onClick={reload} disabled={isLoading || isSaving}>
          {t('accessUserRoles.refresh')}
        </button>

        {canManage && !needsReload && (
          <button
            type="button"
            onClick={save}
            disabled={!canSave}
            className="user-roles-field__apply"
          >
            {t(isSaving ? 'common.status.saving' : 'accessUserRoles.apply')}
          </button>
        )}
      </div>
    </fieldset>
  )
}
