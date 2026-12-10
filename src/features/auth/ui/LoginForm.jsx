import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../api/authApi'
import './auth.css'
import Modal from '../../../shared/ui/modal/Modal'
import eyeIcon from '../../../assets/global/eye.svg'
import eyeClosedIcon from '../../../assets/global/eye-closed.svg'
import userIcon from '../../../assets/global/user.svg'
import adminIcon from '../../../assets/global/admin.svg'
import backIcon from '../../../assets/global/back.svg'
import RecoveryPasswordForm from './RecoveryPasswordForm'
import RegistrationForm from './RegistrationForm'
import AuthConnectionNotice from './AuthConnectionNotice'
import SavedAccountRow from './SavedAccountRow'

import { useTranslation } from '../../../shared/lib/localization'
import { toggleTheme } from '../../../shared/lib/theme'

import {
  saveAuthData,
  saveLocalAccount,
  getLocalAccounts,
  removeLocalAccount,
} from '../model/authStorage'

import { loginAdmin } from '../api/adminAuthApi'
import {
  saveAdminAuthData,
  saveLocalAdminAccount,
  getLocalAdminAccounts,
} from '../model/authStorage'

import logoBlue from '../../../assets/global/LogoBlue.svg'

const AUTH_ERROR_KEYS = {
  authorization: 'auth.login.errors.authorization',
  alreadyAuthorized: 'auth.login.errors.alreadyAuthorized',
  invalidCredentials: 'auth.login.errors.invalidCredentials',
  tooManyAttempts: 'auth.login.errors.tooManyAttempts',
  operatorLimitReached: 'auth.login.errors.operatorLimitReached',
  userDataMissing: 'auth.login.errors.userDataMissing',
  adminAccessDenied: 'auth.login.errors.adminAccessDenied',
}

export default function LoginForm() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const [accounts, setAccounts] = useState(() => getLocalAccounts())
  const [selectedAccount, setSelectedAccount] = useState(
    () => accounts[0] || null,
  )
  const [view, setView] = useState(() =>
    accounts.length ? 'password' : 'email',
  )
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)

  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [isPasswordShown, setIsPasswordShown] = useState(false)
  const [error, setError] = useState('')
  const [modalMessageKey, setModalMessageKey] = useState('')
  const canShowPassword = Boolean(selectedAccount || login.trim())
  const [isLoading, setIsLoading] = useState(false)
  const [authMode, setAuthMode] = useState('user')
  const [accessView, setAccessView] = useState('login')

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setIsPasswordVisible(view !== 'accounts' && canShowPassword)
    })

    return () => cancelAnimationFrame(frame)
  }, [canShowPassword, view])

  async function handleSubmit(event) {
    event.preventDefault()

    setError('')

    const authLogin = selectedAccount?.login || login.trim()

    if (!authLogin) {
      setModalMessageKey('auth.login.validation.emailRequired')
      return
    }

    if (!password) {
      setModalMessageKey('auth.login.validation.passwordRequired')
      return
    }

    setIsLoading(true)

    try {
      if (authMode === 'admin') {
        const authData = await loginAdmin({
          login: authLogin,
          password,
        })

        saveAdminAuthData({
          login: authLogin,
          user: authData.user,
          unit: authData.unit,
          license: authData.license,
          raw: authData,
          authenticatedAt: Date.now(),
        })

        saveLocalAdminAccount({
          login: authLogin,
          password,
          name: authData.user?.name,
          avatar: authData.user?.avatar,
          isLogin: true,
        })

        setAccounts(getLocalAdminAccounts())
        navigate('/admin')
        return
      }

      const authData = await loginUser({
        login: authLogin,
        password,
      })

      saveAuthData({
        login: authLogin,
        user: authData.user,
        unit: authData.unit,
        license: authData.license,
        raw: authData,
        authenticatedAt: Date.now(),
      })

      saveLocalAccount({
        login: authLogin,
        password,
        name: authData.user?.name,
        avatar: authData.user?.avatar,
        isLogin: true,
      })

      setAccounts(getLocalAccounts())
      navigate('/dashboard')
    } catch (err) {
      const errorKey = AUTH_ERROR_KEYS[err.code]

      setError(
        errorKey
          ? t(errorKey)
          : err.message || t('auth.login.errors.authorization'),
      )
    } finally {
      setIsLoading(false)
    }
  }

  function handleRemoveAccount(accountLogin) {
    const nextAccounts = removeLocalAccount(accountLogin, authMode)
    setAccounts(nextAccounts)

    if (selectedAccount?.login === accountLogin) {
      setSelectedAccount(null)
      setLogin('')
      setPassword('')
      setIsPasswordShown(false)
      setIsPasswordVisible(false)
      setError('')
    }

    if (nextAccounts.length === 0) {
      handleUseAnotherAccount()
    }
  }

  function handleShowAccounts() {
    setIsPasswordShown(false)
    setIsPasswordVisible(false)
    setPassword('')
    setError('')

    setTimeout(() => {
      setView('accounts')
    }, 360)
  }

  function handleSelectAccount(account) {
    setIsPasswordVisible(false)
    setSelectedAccount(account)
    setLogin('')
    setPassword('')
    setError('')
    setView('password')
    setIsPasswordShown(false)
  }

  function handleUseAnotherAccount() {
    setIsPasswordShown(false)
    setSelectedAccount(null)
    setLogin('')
    setPassword('')
    setError('')
    setView('email')
  }

  function handleBackToAccounts() {
    setIsPasswordShown(false)
    setSelectedAccount(null)
    setLogin('')
    setPassword('')
    setError('')
    setView('accounts')
  }

  function handleLoginChange(event) {
    setIsPasswordShown(false)
    const nextLogin = event.target.value
    setLogin(nextLogin)

    if (!nextLogin.trim()) {
      setIsPasswordVisible(false)
      setPassword('')
    }
  }

  function getAccountsByMode(mode) {
    return mode === 'admin' ? getLocalAdminAccounts() : getLocalAccounts()
  }

  function handleAuthModeChange(nextMode) {
    const nextAccounts = getAccountsByMode(nextMode)

    setAuthMode(nextMode)
    setAccounts(nextAccounts)
    setSelectedAccount(nextAccounts[0] || null)
    setView(nextAccounts.length ? 'password' : 'email')
    setLogin('')
    setPassword('')
    setError('')
    setIsPasswordShown(false)
  }

  function handleAccessBack() {
    setAccessView('login')
  }

  function handleRecoverySuccess(email) {
    setSelectedAccount(null)
    setLogin(email)
    setPassword('')
    setView('email')
    setAccessView('login')
    setModalMessageKey('auth.login.messages.passwordChanged')
  }

  function handleRegistrationSuccess(account) {
    setAuthMode('user')
    setAccounts(getLocalAccounts())
    setSelectedAccount(null)
    setLogin(account.login)
    setPassword(account.password)
    setView('email')
    setAccessView('login')
    setModalMessageKey('auth.login.messages.accountCreated')
  }

  function getAccountAvatar(account) {
    if (!account) {
      return ''
    }

    const storedAccount = getAccountsByMode(authMode).find(
      (item) => item.login === account.login,
    )

    return account.avatar || storedAccount?.avatar || ''
  }

  return (
    <div className="auth-page">
      <div
        className={`auth-card ${
          accessView === 'login' && view === 'accounts'
            ? 'auth-card--accounts'
            : ''
        }`}
      >
        <div className="auth-logo" aria-hidden="true">
          <img
            src={logoBlue}
            className="auth-logo__img auth-logo__img--blue"
            alt=""
          />
        </div>
        {accessView === 'recovery' ? (
          <RecoveryPasswordForm
            onBack={handleAccessBack}
            onSuccess={handleRecoverySuccess}
          />
        ) : accessView === 'registration' ? (
          <RegistrationForm
            onBack={handleAccessBack}
            onSuccess={handleRegistrationSuccess}
          />
        ) : (
          <>
            <form
              className={`auth-form ${
                view === 'accounts' ? 'auth-form--accounts' : ''
              }`}
              onSubmit={handleSubmit}
            >
              <div
                className="auth-mode-switch"
                data-auth-mode={authMode}
                role="tablist"
                aria-label={t('auth.login.modeLabel')}
              >
                <button
                  type="button"
                  className={
                    authMode === 'user'
                      ? 'auth-mode-switch__item auth-mode-switch__item--active'
                      : 'auth-mode-switch__item'
                  }
                  onClick={() => handleAuthModeChange('user')}
                >
                  <img
                    src={userIcon}
                    alt=""
                    className="auth-mode-switch__icon"
                  />
                  <span>{t('auth.login.userMode')}</span>
                </button>

                <button
                  type="button"
                  className={
                    authMode === 'admin'
                      ? 'auth-mode-switch__item auth-mode-switch__item--active'
                      : 'auth-mode-switch__item'
                  }
                  onClick={() => handleAuthModeChange('admin')}
                >
                  <img
                    src={adminIcon}
                    alt=""
                    className="auth-mode-switch__icon"
                  />
                  <span>{t('auth.login.adminMode')}</span>
                </button>
              </div>
              <h1 className="auth-title">
                <span key={view} className="auth-text-swap">
                  {view === 'accounts'
                    ? t('auth.login.chooseAccountTitle')
                    : t('auth.login.signInTitle')}
                </span>
              </h1>

              {view === 'accounts' ? (
                <>
                  <div className="auth-accounts-list">
                    {accounts.map((account) => (
                      <SavedAccountRow
                        key={`${authMode}:${account.login}`}
                        account={account}
                        avatar={getAccountAvatar(account)}
                        onSelect={handleSelectAccount}
                        onRemove={handleRemoveAccount}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    className="auth-button"
                    onClick={handleUseAnotherAccount}
                  >
                    <span key="other-account" className="auth-text-swap">
                      {t('auth.login.otherAccount')}
                    </span>
                  </button>
                </>
              ) : (
                <>
                  {selectedAccount ? (
                    <>
                      <button
                        type="button"
                        className="auth-account"
                        onClick={handleShowAccounts}
                      >
                        <span className="auth-avatar">
                          {getAccountAvatar(selectedAccount) ? (
                            <img
                              src={getAccountAvatar(selectedAccount)}
                              alt=""
                            />
                          ) : (
                            (selectedAccount.name || selectedAccount.login)
                              .slice(0, 1)
                              .toUpperCase()
                          )}
                        </span>

                        <span className="auth-account__text">
                          <span className="auth-account__name">
                            {selectedAccount.name || selectedAccount.login}
                          </span>
                          <span className="auth-account__login">
                            {selectedAccount.login}
                          </span>
                        </span>
                      </button>

                      <input
                        value={selectedAccount.login}
                        readOnly
                        className="hidden"
                        autoComplete="username"
                      />
                    </>
                  ) : (
                    <>
                      {accounts.length > 0 ? (
                        <div className="auth-email-row">
                          <button
                            type="button"
                            className="auth-back-button"
                            onClick={handleBackToAccounts}
                            aria-label={t('auth.login.backToAccounts')}
                            title={t('auth.login.back')}
                          >
                            <img src={backIcon} alt="" />
                          </button>

                          <input
                            type="email"
                            value={login}
                            onChange={handleLoginChange}
                            placeholder="mail@site.com"
                            className="auth-input auth-email-row__input"
                            autoComplete="username"
                          />
                        </div>
                      ) : (
                        <input
                          type="email"
                          value={login}
                          onChange={handleLoginChange}
                          placeholder="mail@site.com"
                          className="auth-input"
                          autoComplete="username"
                        />
                      )}
                    </>
                  )}

                  {canShowPassword && (
                    <div
                      className={
                        isPasswordVisible
                          ? 'auth-password-field auth-password-field--visible'
                          : 'auth-password-field'
                      }
                    >
                      <div className="auth-password-control">
                        <input
                          type={isPasswordShown ? 'text' : 'password'}
                          value={password}
                          onChange={(event) => setPassword(event.target.value)}
                          placeholder={t('auth.login.passwordPlaceholder')}
                          className="auth-input auth-input--password"
                          autoComplete="current-password"
                        />

                        <button
                          type="button"
                          className="auth-password-toggle"
                          onMouseDown={(event) => event.preventDefault()}
                          onClick={() => setIsPasswordShown((value) => !value)}
                          aria-label={
                            isPasswordShown
                              ? t('auth.login.hidePassword')
                              : t('auth.login.showPassword')
                          }
                          aria-pressed={isPasswordShown}
                          title={
                            isPasswordShown
                              ? t('auth.login.hidePassword')
                              : t('auth.login.showPassword')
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
                    </div>
                  )}

                  <button
                    type="submit"
                    className="auth-button"
                    disabled={isLoading}
                  >
                    <span
                      key={isLoading ? 'loading' : 'login'}
                      className="auth-text-swap"
                    >
                      {isLoading
                        ? t('auth.login.submitting')
                        : t('auth.login.submit')}
                    </span>
                  </button>
                </>
              )}

              {error && <div className="auth-response">{error}</div>}
            </form>

            <div className="auth-footer">
              {authMode === 'user' && (
                <>
                  {/* <button
                    type="button"
                    className="auth-link-button"
                    onClick={() => setAccessView('recovery')}
                  >
                    Восстановить доступ
                  </button>

                  <button
                    type="button"
                    className="auth-link-button"
                    onClick={() => setAccessView('registration')}
                  >
                    Создать аккаунт
                  </button> */}
                </>
              )}

              {accounts.length > 0 && view !== 'accounts' && (
                <button
                  type="button"
                  className="auth-account-switch"
                  onClick={handleShowAccounts}
                  title={t('auth.login.switchAccount')}
                >
                  {t('auth.login.switchAccount')}
                </button>
              )}

              <button
                type="button"
                className="auth-theme-toggle"
                onClick={toggleTheme}
                title={t('navigation.actions.toggleTheme')}
                aria-label={t('navigation.actions.toggleTheme')}
              >
                ◐
              </button>
            </div>
          </>
        )}
      </div>
      <AuthConnectionNotice />
      <Modal
        isOpen={Boolean(modalMessageKey)}
        title={modalMessageKey ? t(modalMessageKey) : ''}
        size="xl"
        onClose={() => setModalMessageKey('')}
      />
    </div>
  )
}
