import { useEffect, useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import Modal from '../shared/ui/modal/Modal'
import ProfileResultModal from '../features/profile/ui/ProfileResultModal'
import {
  changeAdminUserPassword,
  createAdminUser,
  findAdminUsers,
  updateAdminUser,
  blockAdminUser,
  unblockAdminUser,
} from '../features/admin-users/api/adminUsersApi'
import './adminUsersPage.css'
import { findAdminOrganizations } from '../features/admin-organizations/api/adminOrganizationsApi'
import eyeIcon from '../assets/img/svg/eye.svg'
import eyeClosedIcon from '../assets/img/svg/eye-closed.svg'

function isUserBlocked(user) {
  if (user?.enabled != null) {
    return !Boolean(Number(user.enabled))
  }

  return Boolean(user?.blocked || user?.isBlocked)
}

function getUserId(user) {
  return user?.uId ?? user?.id
}

function getUserUnitId(user) {
  return user?.unit ?? user?.unit_id ?? user?.unitId ?? null
}

function getOrganizationId(unit) {
  return unit?.id ?? unit?.wuid
}

function getRoles(user) {
  if (Array.isArray(user?.roles)) {
    return user.roles
  }

  return String(user?.roles || '')
    .split(',')
    .map((role) => role.trim())
    .filter(Boolean)
}

function hasRole(user, role) {
  return getRoles(user).includes(role)
}

function isSuperAdmin(user) {
  return hasRole(user, 'super')
}

function hasAdminRole(user) {
  return (
    Boolean(Number(user?.admin)) ||
    hasRole(user, 'admin') ||
    hasRole(user, 'super')
  )
}

function makeRolesValue(isAdmin) {
  return isAdmin ? 'admin' : 'customer'
}

function getRoleLabel(user) {
  if (isSuperAdmin(user)) {
    return 'Супер администратор'
  }

  if (hasAdminRole(user)) {
    return 'Администратор'
  }

  return 'Пользователь'
}

function getOrganizationName(organizations, unitId, fallback = '') {
  const organization = organizations.find(
    (unit) => String(getOrganizationId(unit)) === String(unitId),
  )

  return organization?.name || fallback
}

function createForm(user = {}) {
  return {
    name: user.name || '',
    job: user.job || '',
    email: user.email || '',
    company: user.company || '',
    phone: formatPhoneInput(user.phone),
    admin: hasAdminRole(user),
    unit: getUserUnitId(user) || '',
  }
}

function createNewUserForm() {
  return {
    name: '',
    email: '',
    phone: '',
    password: '',
    repeatedPassword: '',
    admin: false,
    unit: '',
  }
}

function normalizeFullName(value) {
  return value.trim().replace(/\s+/g, ' ')
}

function normalizeEmail(value) {
  return value.trim().toLowerCase()
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function getRussianPhoneDigits(value) {
  let digits = String(value || '').replace(/\D/g, '')

  if (!digits) {
    return ''
  }

  if (digits.startsWith('8')) {
    digits = `7${digits.slice(1)}`
  }

  if (digits.startsWith('7')) {
    digits = digits.slice(1)
  }

  return digits.slice(0, 10)
}

function formatPhoneInput(value) {
  const digits = getRussianPhoneDigits(value)
  const code = digits.slice(0, 3)
  const first = digits.slice(3, 6)
  const second = digits.slice(6, 8)
  const third = digits.slice(8, 10)

  if (!digits) {
    return ''
  }

  let result = '+7'

  if (code) {
    result += ` (${code}`
  }

  if (code.length === 3) {
    result += ')'
  }

  if (first) {
    result += ` ${first}`
  }

  if (second) {
    result += `-${second}`
  }

  if (third) {
    result += `-${third}`
  }

  return result
}

function normalizePhone(value) {
  const digits = getRussianPhoneDigits(value)

  return digits.length === 10 ? `+7${digits}` : ''
}

function isValidPhone(value) {
  return getRussianPhoneDigits(value).length === 10
}

function getPhoneCaretPosition(value, digitIndex) {
  if (!value) {
    return 0
  }

  if (digitIndex <= 0) {
    const bracketIndex = value.indexOf('(')
    return bracketIndex >= 0 ? bracketIndex + 1 : value.length
  }

  let count = 0

  for (let index = 0; index < value.length; index += 1) {
    const char = value[index]

    if (!/\d/.test(char)) {
      continue
    }

    if (index === 1 && value.startsWith('+7')) {
      continue
    }

    count += 1

    if (count === digitIndex) {
      return index + 1
    }
  }

  return value.length
}

function handlePhoneKeyDown(event, setState) {
  if (event.key !== 'Backspace' && event.key !== 'Delete') {
    return
  }

  const input = event.currentTarget
  const value = input.value
  const selectionStart = input.selectionStart ?? value.length
  const selectionEnd = input.selectionEnd ?? selectionStart
  const digits = getRussianPhoneDigits(value)

  if (!digits) {
    return
  }

  let startIndex = getRussianPhoneDigits(value.slice(0, selectionStart)).length
  let endIndex = getRussianPhoneDigits(value.slice(0, selectionEnd)).length
  let nextCaretIndex = startIndex

  if (selectionStart === selectionEnd) {
    if (event.key === 'Backspace') {
      if (startIndex <= 0) {
        return
      }

      startIndex -= 1
      nextCaretIndex = startIndex
    } else {
      if (startIndex >= digits.length) {
        return
      }

      endIndex = startIndex + 1
    }
  }

  const nextDigits = `${digits.slice(0, startIndex)}${digits.slice(endIndex)}`
  const nextValue = formatPhoneInput(nextDigits)

  event.preventDefault()

  setState((current) => ({
    ...current,
    phone: nextValue,
  }))

  requestAnimationFrame(() => {
    const caret = getPhoneCaretPosition(nextValue, nextCaretIndex)
    input.setSelectionRange(caret, caret)
  })
}

function getInitial(user) {
  return (user.name || user.email || '?').trim().charAt(0).toUpperCase()
}

export default function AdminUsersPage() {
  const { authData, setAuthData } = useOutletContext()
  const currentUserId = getUserId(authData?.user)
  const unitId =
    authData?.unit?.id ?? authData?.unit?.wuid ?? authData?.user?.unit
  const isCurrentSuperAdmin = isSuperAdmin(authData?.user)
  const [users, setUsers] = useState(() => authData?.raw?.users || [])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [organizations, setOrganizations] = useState([])
  const [organizationFilter, setOrganizationFilter] = useState('all')
  const [selectedUser, setSelectedUser] = useState(null)
  const [form, setForm] = useState(() => createForm())
  const [password, setPassword] = useState('')
  const [repeatedPassword, setRepeatedPassword] = useState('')
  const [isPasswordShown, setIsPasswordShown] = useState(false)
  const [isRepeatedPasswordShown, setIsRepeatedPasswordShown] = useState(false)
  const [isCreatePasswordShown, setIsCreatePasswordShown] = useState(false)
  const [isCreateRepeatedPasswordShown, setIsCreateRepeatedPasswordShown] =
    useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isStatusSaving, setIsStatusSaving] = useState(false)
  const [isPasswordSaving, setIsPasswordSaving] = useState(false)
  const [result, setResult] = useState(null)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [createFormData, setCreateFormData] = useState(() =>
    createNewUserForm(),
  )
  const [isCreating, setIsCreating] = useState(false)

  useEffect(() => {
    let isCancelled = false

    async function loadOrganizations() {
      if (!isCurrentSuperAdmin) {
        return
      }

      try {
        const items = await findAdminOrganizations({ page: 0 })

        if (!isCancelled) {
          setOrganizations(items)
        }
      } catch (error) {
        if (!isCancelled) {
          setLoadError(error.message)
        }
      }
    }

    loadOrganizations()

    return () => {
      isCancelled = true
    }
  }, [isCurrentSuperAdmin])

  useEffect(() => {
    let isCancelled = false

    async function loadUsers() {
      setIsLoading(true)
      setLoadError('')

      try {
        const items = await findAdminUsers({
          page: 0,
          unit: isCurrentSuperAdmin
            ? organizationFilter === 'all'
              ? null
              : organizationFilter
            : unitId,
        })

        if (!isCancelled) {
          setUsers(items)
        }
      } catch (error) {
        if (!isCancelled) {
          setLoadError(error.message)
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false)
        }
      }
    }

    loadUsers()

    return () => {
      isCancelled = true
    }
  }, [isCurrentSuperAdmin, organizationFilter, unitId])

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase()

    return users.filter((user) => {
      const isBlocked = isUserBlocked(user)

      if (statusFilter === 'active' && isBlocked) {
        return false
      }

      if (statusFilter === 'blocked' && !isBlocked) {
        return false
      }

      if (!query) {
        return true
      }

      return [user.name, user.job, user.email, user.phone, user.company]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query))
    })
  }, [search, statusFilter, users])

  function openUser(user) {
    setSelectedUser(user)
    setForm(createForm(user))
    setPassword('')
    setRepeatedPassword('')
    setIsPasswordShown(false)
    setIsRepeatedPasswordShown(false)
  }

  function closeUser() {
    setSelectedUser(null)
  }

  function handleChange(event) {
    const { name, value, type, checked } = event.target

    if (name === 'unit') {
      setForm((current) => ({
        ...current,
        unit: value,
      }))
      return
    }

    setForm((current) => ({
      ...current,
      [name]:
        name === 'phone'
          ? formatPhoneInput(value)
          : type === 'checkbox'
            ? checked
            : value,
    }))
  }

  function patchUser(userId, changes) {
    setUsers((current) =>
      current.map((user) =>
        getUserId(user) === userId ? { ...user, ...changes } : user,
      ),
    )

    if (getUserId(authData?.user) === userId) {
      const nextUser = {
        ...authData.user,
        ...changes,
      }

      const nextAuthData = {
        ...authData,
        user: nextUser,
        raw: authData.raw
          ? {
              ...authData.raw,
              user: nextUser,
              users: users.map((user) =>
                getUserId(user) === userId ? { ...user, ...changes } : user,
              ),
            }
          : authData.raw,
      }

      setAuthData?.(nextAuthData)
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const userId = getUserId(selectedUser)

    if (!userId) {
      setResult({ type: 'error', message: 'Не найден пользователь' })
      return
    }

    const savedForm = createForm(selectedUser)
    const nextName = normalizeFullName(form.name)
    const savedName = normalizeFullName(savedForm.name)
    const nextPhone = normalizePhone(form.phone)
    const savedPhone = normalizePhone(savedForm.phone)

    if (!nextName) {
      setResult({ type: 'error', message: 'Введите ФИО пользователя' })
      return
    }

    if (!isValidPhone(form.phone)) {
      setResult({ type: 'error', message: 'Введите корректный номер телефона' })
      return
    }

    const attr = {}

    if (nextName !== savedName) {
      attr.name = nextName
    }

    if (form.job !== savedForm.job) {
      attr.job = form.job
    }

    if (
      isCurrentSuperAdmin &&
      form.unit &&
      String(form.unit) !== String(savedForm.unit)
    ) {
      attr.unit = Number(form.unit)
    }

    if (nextPhone !== savedPhone) {
      attr.phone = nextPhone
    }

    if (
      Number(getUserId(selectedUser)) !== Number(currentUserId) &&
      form.admin !== savedForm.admin
    ) {
      attr.roles = makeRolesValue(form.admin)
    }

    if (!Object.keys(attr).length) {
      setResult({ type: 'success' })
      return
    }

    setIsSaving(true)

    try {
      const response = await updateAdminUser(userId, attr)

      if (response.state === false) {
        throw new Error('Сервер не сохранил изменения')
      }

      patchUser(userId, attr)
      setSelectedUser((current) => ({ ...current, ...attr }))
      setResult({ type: 'success' })
    } catch (error) {
      setResult({ type: 'error', message: error.message })
    } finally {
      setIsSaving(false)
    }
  }

  async function handlePasswordSubmit(event) {
    event.preventDefault()

    const userId = getUserId(selectedUser)

    if (!password) {
      setResult({ type: 'error', message: 'Введите новый пароль' })
      return
    }

    if (password !== repeatedPassword) {
      setResult({ type: 'error', message: 'Пароли не совпадают' })
      return
    }

    setIsPasswordSaving(true)

    try {
      const response = await changeAdminUserPassword(userId, password)

      if (!response.changedRows && response.state === false) {
        throw new Error('Пароль не был изменен')
      }

      setPassword('')
      setRepeatedPassword('')
      setResult({ type: 'success' })
    } catch (error) {
      setResult({ type: 'error', message: error.message })
    } finally {
      setIsPasswordSaving(false)
    }
  }

  async function handleToggleUserStatus() {
    const userId = getUserId(selectedUser)

    if (!userId || Number(userId) === Number(currentUserId)) {
      return
    }

    const isBlocked = isUserBlocked(selectedUser)

    setIsStatusSaving(true)

    try {
      const response = isBlocked
        ? await unblockAdminUser(userId)
        : await blockAdminUser(userId)

      if (response.state === false) {
        throw new Error('Сервер не изменил статус пользователя')
      }

      const changes = {
        enabled: isBlocked ? 1 : 0,
      }

      patchUser(userId, changes)
      setSelectedUser((current) => ({ ...current, ...changes }))
      setResult({ type: 'success' })
    } catch (error) {
      setResult({ type: 'error', message: error.message })
    } finally {
      setIsStatusSaving(false)
    }
  }

  function openCreateUser() {
    setCreateFormData({
      ...createNewUserForm(),
      unit:
        isCurrentSuperAdmin && organizationFilter !== 'all'
          ? organizationFilter
          : !isCurrentSuperAdmin
            ? unitId
            : '',
    })
    setIsCreatePasswordShown(false)
    setIsCreateRepeatedPasswordShown(false)
    setIsCreateOpen(true)
  }

  function closeCreateUser() {
    setIsCreateOpen(false)
  }

  function handleCreateChange(event) {
    const { name, value, type, checked } = event.target

    if (name === 'unit') {
      setCreateFormData((current) => ({
        ...current,
        unit: value,
      }))
      return
    }

    setCreateFormData((current) => ({
      ...current,
      [name]:
        name === 'phone'
          ? formatPhoneInput(value)
          : type === 'checkbox'
            ? checked
            : value,
    }))
  }
  async function handleCreateSubmit(event) {
    event.preventDefault()

    const selectedUnitId = isCurrentSuperAdmin ? createFormData.unit : unitId

    if (!selectedUnitId) {
      setResult({ type: 'error', message: 'Выберите организацию' })
      return
    }

    const fullName = normalizeFullName(createFormData.name)
    const email = normalizeEmail(createFormData.email)
    const phone = normalizePhone(createFormData.phone)

    if (!fullName) {
      setResult({ type: 'error', message: 'Введите ФИО пользователя' })
      return
    }

    if (!email || !isValidEmail(email)) {
      setResult({ type: 'error', message: 'Введите корректную почту' })
      return
    }

    if (!phone || !isValidPhone(phone)) {
      setResult({ type: 'error', message: 'Введите корректный номер телефона' })
      return
    }

    if (!createFormData.password) {
      setResult({ type: 'error', message: 'Введите пароль' })
      return
    }

    if (createFormData.password !== createFormData.repeatedPassword) {
      setResult({ type: 'error', message: 'Пароли не совпадают' })
      return
    }

    setIsCreating(true)

    try {
      const response = await createAdminUser({
        ...createFormData,
        unit: selectedUnitId,
        name: fullName,
        email,
        phone,
      })

      if (response.state === false) {
        throw new Error('Сервер не создал пользователя')
      }

      const userId = response.insertId ?? response.responseData?.insertId

      setUsers((current) => [
        {
          uId: userId,
          unit: selectedUnitId,
          company: getOrganizationName(
            organizations,
            selectedUnitId,
            authData?.unit?.name || '',
          ),
          name: fullName,
          email,
          phone,
          roles: createFormData.admin ? 'admin' : 'customer',
          admin: createFormData.admin ? 1 : 0,
        },
        ...current,
      ])

      closeCreateUser()
      setResult({ type: 'success' })
    } catch (error) {
      setResult({ type: 'error', message: error.message })
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <section className="admin-users-page">
      <header className="admin-users-page__header">
        {loadError && (
          <div className="admin-users-table__empty">{loadError}</div>
        )}
        <div>
          <h1>Пользователи</h1>
          <p>{users.length} всего</p>
        </div>

        <div className="admin-users-page__tools">
          {isCurrentSuperAdmin && (
            <select
              className="admin-users-page__select"
              value={organizationFilter}
              onChange={(event) => setOrganizationFilter(event.target.value)}
            >
              <option value="all">Все организации</option>
              {organizations.map((unit) => (
                <option
                  key={getOrganizationId(unit)}
                  value={getOrganizationId(unit)}
                >
                  {unit.name || `Организация ${getOrganizationId(unit)}`}
                </option>
              ))}
            </select>
          )}

          <select
            className="admin-users-page__select admin-users-page__select--status"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="all">Все статусы</option>
            <option value="active">Активные</option>
            <option value="blocked">Заблокированные</option>
          </select>

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Поиск"
            className="admin-users-page__search"
          />

          <button
            type="button"
            className="admin-users-page__create"
            onClick={openCreateUser}
          >
            Добавить
          </button>
        </div>
      </header>

      <div className="admin-users-table">
        <div className="admin-users-table__head">
          <span>Пользователь</span>
          <span>Должность</span>
          <span>Email</span>
          <span>Телефон</span>
          <span>Роль</span>
        </div>

        {filteredUsers.map((user) => (
          <button
            key={getUserId(user)}
            type="button"
            className={`admin-users-table__row${
              isUserBlocked(user) ? ' admin-users-table__row--blocked' : ''
            }`}
            onClick={() => openUser(user)}
          >
            <span className="admin-users-table__person">
              <span className="admin-users-table__avatar">
                {user.avatar ? (
                  <img src={user.avatar} alt="" />
                ) : (
                  getInitial(user)
                )}
              </span>
              <span>
                <strong>{user.name || '-'}</strong>
                <small>{user.company || '-'}</small>
              </span>
            </span>

            <span>{user.job || '-'}</span>
            <span>{user.email || '-'}</span>
            <span>{user.phone || '-'}</span>
            <span className="admin-users-table__role">
              <span>{getRoleLabel(user)}</span>
              {isUserBlocked(user) && (
                <span className="admin-users-table__status-badge">
                  Заблокирован
                </span>
              )}
            </span>
          </button>
        ))}

        {isLoading && (
          <div className="admin-users-table__empty">
            Загрузка пользователей...
          </div>
        )}

        {!isLoading && !filteredUsers.length && (
          <div className="admin-users-table__empty">
            Пользователи не найдены
          </div>
        )}
      </div>

      {selectedUser && (
        <Modal isOpen title="Профиль пользователя" size="lg">
          <form className="admin-user-form" onSubmit={handleSubmit}>
            <div className="admin-user-form__fields">
              <label>
                ФИО
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Иванов Иван Иванович"
                />
              </label>

              <label>
                Должность
                <input name="job" value={form.job} onChange={handleChange} />
              </label>

              <label>
                Email
                <input name="email" value={form.email} disabled />
              </label>

              {isCurrentSuperAdmin && (
                <label>
                  Организация
                  <select name="unit" value={form.unit} onChange={handleChange}>
                    <option value="">Не выбрана</option>
                    {organizations.map((unit) => (
                      <option
                        key={getOrganizationId(unit)}
                        value={getOrganizationId(unit)}
                      >
                        {unit.name || `Организация ${getOrganizationId(unit)}`}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <label>
                Телефон
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  onKeyDown={(event) => handlePhoneKeyDown(event, setForm)}
                  placeholder="+7 (999) 999-99-99"
                  inputMode="tel"
                />
              </label>

              <label className="admin-user-form__checkbox">
                <input
                  type="checkbox"
                  name="admin"
                  checked={form.admin}
                  disabled={
                    Number(getUserId(selectedUser)) === Number(currentUserId)
                  }
                  onChange={handleChange}
                />
                Администратор
              </label>
            </div>

            <div className="admin-user-form__actions">
              <button type="submit" disabled={isSaving}>
                {isSaving ? 'Сохранение...' : 'Сохранить'}
              </button>

              {Number(getUserId(selectedUser)) !== Number(currentUserId) && (
                <button
                  type="button"
                  className={
                    isUserBlocked(selectedUser)
                      ? 'admin-user-form__unblock'
                      : 'admin-user-form__block'
                  }
                  disabled={isStatusSaving}
                  onClick={handleToggleUserStatus}
                >
                  {isStatusSaving
                    ? 'Сохранение...'
                    : isUserBlocked(selectedUser)
                      ? 'Разблокировать'
                      : 'Заблокировать'}
                </button>
              )}

              <button type="button" onClick={closeUser}>
                Закрыть
              </button>
            </div>
          </form>

          <form
            className="admin-user-form__password"
            onSubmit={handlePasswordSubmit}
          >
            <div className="admin-user-form__password-control">
              <input
                type={isPasswordShown ? 'text' : 'password'}
                placeholder="Новый пароль"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />

              <button
                type="button"
                className="admin-user-form__password-toggle"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => setIsPasswordShown((value) => !value)}
                aria-label={
                  isPasswordShown ? 'Скрыть пароль' : 'Показать пароль'
                }
                aria-pressed={isPasswordShown}
                title={isPasswordShown ? 'Скрыть пароль' : 'Показать пароль'}
              >
                <img
                  src={isPasswordShown ? eyeIcon : eyeClosedIcon}
                  alt=""
                  width="20"
                  height="20"
                />
              </button>
            </div>

            <div className="admin-user-form__password-control">
              <input
                type={isRepeatedPasswordShown ? 'text' : 'password'}
                placeholder="Повторите пароль"
                value={repeatedPassword}
                onChange={(event) => setRepeatedPassword(event.target.value)}
              />

              <button
                type="button"
                className="admin-user-form__password-toggle"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => setIsRepeatedPasswordShown((value) => !value)}
                aria-label={
                  isRepeatedPasswordShown ? 'Скрыть пароль' : 'Показать пароль'
                }
                aria-pressed={isRepeatedPasswordShown}
                title={
                  isRepeatedPasswordShown ? 'Скрыть пароль' : 'Показать пароль'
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
              {isPasswordSaving ? 'Сохранение...' : 'Сменить пароль'}
            </button>
          </form>
        </Modal>
      )}

      {isCreateOpen && (
        <Modal isOpen title="Новый пользователь" size="lg">
          <form className="admin-user-form" onSubmit={handleCreateSubmit}>
            <div className="admin-user-form__fields">
              <label>
                ФИО
                <input
                  name="name"
                  value={createFormData.name}
                  onChange={handleCreateChange}
                  placeholder="Иванов Иван Иванович"
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  name="email"
                  value={createFormData.email}
                  onChange={handleCreateChange}
                />
              </label>

              <label>
                Телефон
                <input
                  name="phone"
                  value={createFormData.phone}
                  onChange={handleCreateChange}
                  onKeyDown={(event) =>
                    handlePhoneKeyDown(event, setCreateFormData)
                  }
                  placeholder="+7 (999) 999-99-99"
                  inputMode="tel"
                />
              </label>

              {isCurrentSuperAdmin && (
                <label>
                  Организация
                  <select
                    name="unit"
                    value={createFormData.unit}
                    onChange={handleCreateChange}
                  >
                    <option value="">Выберите организацию</option>
                    {organizations.map((unit) => (
                      <option
                        key={getOrganizationId(unit)}
                        value={getOrganizationId(unit)}
                      >
                        {unit.name || `Организация ${getOrganizationId(unit)}`}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <label className="admin-user-form__create-password">
                Пароль
                <div className="admin-user-form__password-control">
                  <input
                    type={isCreatePasswordShown ? 'text' : 'password'}
                    name="password"
                    value={createFormData.password}
                    onChange={handleCreateChange}
                  />

                  <button
                    type="button"
                    className="admin-user-form__password-toggle"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => setIsCreatePasswordShown((value) => !value)}
                    aria-label={
                      isCreatePasswordShown
                        ? 'Скрыть пароль'
                        : 'Показать пароль'
                    }
                    aria-pressed={isCreatePasswordShown}
                    title={
                      isCreatePasswordShown
                        ? 'Скрыть пароль'
                        : 'Показать пароль'
                    }
                  >
                    <img
                      src={isCreatePasswordShown ? eyeIcon : eyeClosedIcon}
                      alt=""
                      width="20"
                      height="20"
                    />
                  </button>
                </div>
              </label>

              <label className="admin-user-form__create-password-repeat">
                Повторите пароль
                <div className="admin-user-form__password-control">
                  <input
                    type={isCreateRepeatedPasswordShown ? 'text' : 'password'}
                    name="repeatedPassword"
                    value={createFormData.repeatedPassword}
                    onChange={handleCreateChange}
                  />

                  <button
                    type="button"
                    className="admin-user-form__password-toggle"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() =>
                      setIsCreateRepeatedPasswordShown((value) => !value)
                    }
                    aria-label={
                      isCreateRepeatedPasswordShown
                        ? 'Скрыть пароль'
                        : 'Показать пароль'
                    }
                    aria-pressed={isCreateRepeatedPasswordShown}
                    title={
                      isCreateRepeatedPasswordShown
                        ? 'Скрыть пароль'
                        : 'Показать пароль'
                    }
                  >
                    <img
                      src={
                        isCreateRepeatedPasswordShown ? eyeIcon : eyeClosedIcon
                      }
                      alt=""
                      width="20"
                      height="20"
                    />
                  </button>
                </div>
              </label>

              <label className="admin-user-form__checkbox">
                <input
                  type="checkbox"
                  name="admin"
                  checked={createFormData.admin}
                  onChange={handleCreateChange}
                />
                Администратор
              </label>
            </div>

            <div className="admin-user-form__actions">
              <button type="submit" disabled={isCreating}>
                {isCreating ? 'Создание...' : 'Создать'}
              </button>

              <button type="button" onClick={closeCreateUser}>
                Закрыть
              </button>
            </div>
          </form>
        </Modal>
      )}

      <ProfileResultModal result={result} onClose={() => setResult(null)} />
    </section>
  )
}
