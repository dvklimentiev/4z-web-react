import { wsQuery } from '../../../shared/api/wsClient'

function getErrorMessage(response, fallback) {
  return (
    response?.error?.message ||
    response?.message ||
    response?.responseData?.message ||
    fallback
  )
}

function ensureSuccess(response, fallback) {
  if (!response || response.error || response.status === false) {
    throw new Error(getErrorMessage(response, fallback))
  }

  return response.responseData ?? response
}

export async function checkEmailExists(email) {
  const response = await wsQuery({
    action: 'account_exist',
    data: {
      email: email.trim(),
    },
  })

  if (!response || response.error) {
    throw new Error(
      getErrorMessage(response, 'Не удалось проверить адрес электронной почты'),
    )
  }

  return Boolean(response.responseData?.exist ?? response.exist)
}

export async function checkPhoneExists(phone) {
  const response = await wsQuery({
    action: 'phone_exist',
    data: {
      phone: phone.trim(),
    },
  })

  if (!response || response.error) {
    throw new Error(
      getErrorMessage(response, 'Не удалось проверить номер телефона'),
    )
  }

  return Boolean(response.responseData?.exist ?? response.exist)
}

export async function registerUser(form) {
  const response = await wsQuery('user.signUp', {
    email: form.email.trim(),
    passwd: form.password,
    rpasswd: form.passwordRepeat,
    name: form.name.trim(),
    phone: form.phone.trim(),
    company: form.company.trim(),
    website:
      form.website?.trim() || `site-${form.email.trim().replace('@', '-')}`,
    token: form.token || null,
    language: 'ru',
  })

  return ensureSuccess(response, 'Не удалось создать аккаунт')
}

export async function requestPasswordReset(email) {
  const response = await wsQuery({
    action: 'reset_password',
    data: {
      email: email.trim(),
      language: 'ru',
    },
  })

  return ensureSuccess(response, 'Не удалось отправить код подтверждения')
}

export async function setRecoveredPassword({
  email,
  code,
  password,
  passwordRepeat,
}) {
  const response = await wsQuery({
    action: 'set_password',
    data: {
      email: email.trim(),
      code: code.trim(),
      passwd: password,
      rpasswd: passwordRepeat,
      language: 'ru',
    },
  })

  return ensureSuccess(response, 'Не удалось изменить пароль')
}
