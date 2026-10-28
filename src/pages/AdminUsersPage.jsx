import { useEffect, useMemo, useRef, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import Modal from '../shared/ui/modal/Modal'
import { ProfileResultModal } from '../features/profile'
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
import eyeIcon from '../assets/global/eye.svg'
import eyeClosedIcon from '../assets/global/eye-closed.svg'
import { useTranslation } from '../shared/lib/localization'

import { ajwsx } from '../legacy/core/networkLayer/wss'
import {
  RolesApi,
  PermissionsApi,
  UserRolesField,
  UserRolesSelector,
  useCreateUserRolesViewModel,
} from '../features/access'

import useAccessDirectories from '../features/access/viewmodel/useAccessDirectories'

import createAdminUserWithRoles from '../features/admin-users/model/service/createAdminUserWithRoles'

function isUserBlocked(user) {
  if (user?.enabled != null) {
    return !Number(user.enabled)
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

function getRoleLabelKey(user) {
  if (isSuperAdmin(user)) {
    return 'adminUsers.roles.superAdmin'
  }

  if (hasAdminRole(user)) {
    return 'adminUsers.roles.admin'
  }

  return 'adminUsers.roles.user'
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

function createAdminUserErrorResult(code, message = '') {
  return {
    type: 'error',
    code,
    message,
  }
}

function createAdminUserRequestErrorResult(error, fallbackCode) {
  return createAdminUserErrorResult(
    error?.code || fallbackCode,
    error?.message || '',
  )
}

const ADMIN_USERS_LOAD_ERROR_KEYS = {
  adminUsersLoad: 'adminUsers.errors.load',
  load: 'adminOrganizations.errors.load',
}

export default function AdminUsersPage() {
  const { t } = useTranslation()
  const directories = useAccessDirectories()
  const rolesApi = useMemo(() => new RolesApi(ajwsx), [])
  const permissionsApi = useMemo(() => new PermissionsApi(ajwsx), [])
  const [isRolesSaving, setIsRolesSaving] = useState(false)
  const { authData, setAuthData } = useOutletContext()
  const currentUserId = getUserId(authData?.user)
  const unitId =
    authData?.unit?.id ?? authData?.unit?.wuid ?? authData?.user?.unit
  const isCurrentSuperAdmin = isSuperAdmin(authData?.user)
  const [users, setUsers] = useState(() => authData?.raw?.users || [])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)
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

  const createUserSavingRef = useRef(false)

  const directoryRefreshActiveRef = useRef(false)

  useEffect(() => {
    directoryRefreshActiveRef.current = true

    return () => {
      directoryRefreshActiveRef.current = false
    }
  }, [])

  function refreshUsersDirectory() {
    if (!directoryRefreshActiveRef.current) return

    return Promise.allSettled([directories.reload('users')])
  }

  const createRoles = useCreateUserRolesViewModel({
    rolesApi,
    permissionsApi,
    enabled: isCreateOpen,
    targetUnitId: Number(isCurrentSuperAdmin ? createFormData.unit : unitId),
    sessionUnitId: Number(unitId),
    disabled: isCreating,
  })

  const hasPendingUserUnitChange =
    Boolean(selectedUser) &&
    Number(form.unit) !== Number(getUserUnitId(selectedUser))

  const loadErrorText = loadError
    ? loadError.message ||
      t(
        ADMIN_USERS_LOAD_ERROR_KEYS[loadError.code] ||
          ADMIN_USERS_LOAD_ERROR_KEYS.adminUsersLoad,
      )
    : ''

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
          setLoadError(error)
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
      setLoadError(null)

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
          setLoadError(error)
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
    if (isRolesSaving) return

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

    if (isSaving || isRolesSaving) return

    const userId = getUserId(selectedUser)

    if (!userId) {
      setResult(createAdminUserErrorResult('adminUserNotFound'))
      return
    }

    const savedForm = createForm(selectedUser)
    const nextName = normalizeFullName(form.name)
    const savedName = normalizeFullName(savedForm.name)
    const nextPhone = normalizePhone(form.phone)
    const savedPhone = normalizePhone(savedForm.phone)

    if (!nextName) {
      setResult(createAdminUserErrorResult('adminUserNameRequired'))
      return
    }

    if (!isValidPhone(form.phone)) {
      setResult(createAdminUserErrorResult('adminUserPhoneInvalid'))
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

    if (!Object.keys(attr).length) {
      setResult({ type: 'success' })
      return
    }

    setIsSaving(true)

    try {
      const response = await updateAdminUser(userId, attr)

      if (response.state === false) {
        setResult(createAdminUserErrorResult('adminUserSaveNotPersisted'))
        return
      }

      patchUser(userId, attr)
      setSelectedUser((current) => ({ ...current, ...attr }))
      setResult({ type: 'success' })
    } catch (error) {
      setResult(createAdminUserRequestErrorResult(error, 'adminUserSave'))
    } finally {
      setIsSaving(false)
      refreshUsersDirectory()
    }
  }

  async function handlePasswordSubmit(event) {
    event.preventDefault()

    if (isRolesSaving) return

    const userId = getUserId(selectedUser)

    if (!password) {
      setResult(createAdminUserErrorResult('adminUserNewPasswordRequired'))
      return
    }

    if (password !== repeatedPassword) {
      setResult(createAdminUserErrorResult('adminUserPasswordMismatch'))
      return
    }

    setIsPasswordSaving(true)

    try {
      const response = await changeAdminUserPassword(userId, password)

      if (!response.changedRows && response.state === false) {
        setResult(createAdminUserErrorResult('adminUserPasswordNotChanged'))
        return
      }

      setPassword('')
      setRepeatedPassword('')
      setResult({ type: 'success' })
    } catch (error) {
      setResult(createAdminUserRequestErrorResult(error, 'adminUserPassword'))
    } finally {
      setIsPasswordSaving(false)
    }
  }

  async function handleToggleUserStatus() {
    if (isRolesSaving) return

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
        setResult(createAdminUserErrorResult('adminUserStatusNotChanged'))
        return
      }

      const changes = {
        enabled: isBlocked ? 1 : 0,
      }

      patchUser(userId, changes)
      setSelectedUser((current) => ({ ...current, ...changes }))
      setResult({ type: 'success' })
    } catch (error) {
      setResult(createAdminUserRequestErrorResult(error, 'adminUserStatus'))
    } finally {
      setIsStatusSaving(false)
      refreshUsersDirectory()
    }
  }

  function openCreateUser() {
    createRoles.reset()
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
    if (createUserSavingRef.current) return

    setIsCreateOpen(false)
  }

  function handleCreateChange(event) {
    if (createUserSavingRef.current) return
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

    if (createUserSavingRef.current || createRoles.isLoading) {
      return
    }

    const selectedUnitId = Number(
      isCurrentSuperAdmin ? createFormData.unit : unitId,
    )

    if (!Number.isSafeInteger(selectedUnitId) || selectedUnitId <= 0) {
      setResult(createAdminUserErrorResult('adminUserOrganizationRequired'))
      return
    }

    const fullName = normalizeFullName(createFormData.name)
    const email = normalizeEmail(createFormData.email)
    const phone = normalizePhone(createFormData.phone)

    if (!fullName) {
      setResult(createAdminUserErrorResult('adminUserNameRequired'))
      return
    }

    if (!email || !isValidEmail(email)) {
      setResult(createAdminUserErrorResult('adminUserEmailInvalid'))
      return
    }

    if (!phone || !isValidPhone(phone)) {
      setResult(createAdminUserErrorResult('adminUserPhoneInvalid'))
      return
    }

    if (!createFormData.password) {
      setResult(createAdminUserErrorResult('adminUserPasswordRequired'))
      return
    }

    if (createFormData.password !== createFormData.repeatedPassword) {
      setResult(createAdminUserErrorResult('adminUserPasswordMismatch'))
      return
    }

    createUserSavingRef.current = true
    setIsCreating(true)

    try {
      const outcome = await createAdminUserWithRoles({
        createUser: createAdminUser,
        rolesApi,
        data: {
          unit: selectedUnitId,
          name: fullName,
          email,
          phone,
          password: createFormData.password,
        },
        roleIds: createRoles.selectedRoleIds,
        canAssign: createRoles.canAssign,
      })

      setIsCreateOpen(false)
      setCreateFormData(createNewUserForm())

      if (!outcome.userId) {
        try {
          const items = await findAdminUsers({
            page: 0,
            unit: isCurrentSuperAdmin
              ? organizationFilter === 'all'
                ? null
                : organizationFilter
              : unitId,
          })

          setUsers(items)
        } catch {
          // Ответ на создание получен; автоматически повторять его нельзя.
        }

        setResult(
          createAdminUserErrorResult(
            'adminUserAction',
            t('accessUserRoles.createdWithoutId'),
          ),
        )
        return
      }

      const createdUser = {
        uId: outcome.userId,
        unit: selectedUnitId,
        company: getOrganizationName(
          organizations,
          selectedUnitId,
          authData?.unit?.name || '',
        ),
        name: fullName,
        email,
        phone,
        roles: 'customer',
        admin: 0,
      }

      setUsers((current) => [createdUser, ...current])

      if (outcome.rolesError) {
        openUser(createdUser)

        setResult(
          createAdminUserErrorResult(
            'adminUserAction',
            t('accessUserRoles.createdWithRoleError'),
          ),
        )
      } else {
        setResult({ type: 'success' })
      }
    } catch (error) {
      setResult(createAdminUserRequestErrorResult(error, 'adminUserCreate'))
    } finally {
      createUserSavingRef.current = false
      setIsCreating(false)
      refreshUsersDirectory()
    }
  }

  return (
    <section className="admin-users-page">
      <header className="admin-users-page__header">
        <div className="admin-users-page__title-row">
          <div>
            <h1>{t('adminUsers.title')}</h1>
            <p>{t('adminUsers.total', { count: users.length })}</p>
          </div>

          <button
            type="button"
            className="admin-users-page__create"
            onClick={openCreateUser}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>

            {t('adminUsers.actions.add')}
          </button>
        </div>

        <div className="admin-users-page__tools">
          <label className="admin-users-page__filter admin-users-page__filter--search">
            <span>{t('adminUsers.searchPlaceholder')}</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t('adminUsers.searchPlaceholder')}
              className="admin-users-page__search"
            />
          </label>

          {isCurrentSuperAdmin && (
            <label className="admin-users-page__filter">
              <span>{t('adminUsers.fields.organization')}</span>
              <select
                className="admin-users-page__select"
                value={organizationFilter}
                onChange={(event) => setOrganizationFilter(event.target.value)}
              >
                <option value="all">
                  {t('adminUsers.filters.allOrganizations')}
                </option>

                {organizations.map((unit) => (
                  <option
                    key={getOrganizationId(unit)}
                    value={getOrganizationId(unit)}
                  >
                    {unit.name ||
                      t('adminUsers.organizationWithId', {
                        id: getOrganizationId(unit),
                      })}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label className="admin-users-page__filter">
            <span>{t('adminUsers.filters.status')}</span>
            <select
              className="admin-users-page__select admin-users-page__select--status"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="all">{t('adminUsers.filters.allStatuses')}</option>
              <option value="active">{t('adminUsers.filters.active')}</option>
              <option value="blocked">{t('adminUsers.filters.blocked')}</option>
            </select>
          </label>
        </div>

        {loadErrorText && (
          <div role="alert" className="admin-users-page__error">
            {loadErrorText}
          </div>
        )}
      </header>

      <div className="admin-users-table">
        <div className="admin-users-table__head">
          <span>{t('adminUsers.columns.user')}</span>
          <span>{t('adminUsers.columns.job')}</span>
          <span>{t('adminUsers.columns.email')}</span>
          <span>{t('adminUsers.columns.phone')}</span>
          <span>{t('adminUsers.columns.role')}</span>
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
              <span>{t(getRoleLabelKey(user))}</span>
              {isUserBlocked(user) && (
                <span className="admin-users-table__status-badge">
                  {t('adminUsers.status.blocked')}
                </span>
              )}
            </span>
          </button>
        ))}

        {isLoading && (
          <div className="admin-users-table__empty">
            {t('adminUsers.states.loading')}
          </div>
        )}

        {!isLoading && !filteredUsers.length && (
          <div className="admin-users-table__empty">
            {t('adminUsers.states.empty')}
          </div>
        )}
      </div>

      {selectedUser && (
        <Modal
          isOpen
          title={t('adminUsers.modals.profile')}
          size="lg"
          overlayClassName="admin-user-editor"
        >
          <form className="admin-user-form" onSubmit={handleSubmit}>
            <div className="admin-user-form__fields">
              <label>
                {t('adminUsers.fields.fullName')}
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t('adminUsers.placeholders.fullName')}
                />
              </label>

              <label>
                {t('adminUsers.fields.job')}
                <input name="job" value={form.job} onChange={handleChange} />
              </label>

              <label>
                {t('adminUsers.fields.email')}
                <input name="email" value={form.email} disabled />
              </label>

              {isCurrentSuperAdmin && (
                <label>
                  {t('adminUsers.fields.organization')}
                  <select
                    name="unit"
                    value={form.unit}
                    onChange={handleChange}
                    disabled={isRolesSaving}
                  >
                    <option value="">
                      {t('adminUsers.options.organizationNotSelected')}
                    </option>
                    {organizations.map((unit) => (
                      <option
                        key={getOrganizationId(unit)}
                        value={getOrganizationId(unit)}
                      >
                        {unit.name ||
                          t('adminUsers.organizationWithId', {
                            id: getOrganizationId(unit),
                          })}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <label>
                {t('adminUsers.fields.phone')}
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  onKeyDown={(event) => handlePhoneKeyDown(event, setForm)}
                  placeholder="+7 (999) 999-99-99"
                  inputMode="tel"
                />
              </label>

              <UserRolesField
                key={getUserId(selectedUser)}
                rolesApi={rolesApi}
                permissionsApi={permissionsApi}
                userId={Number(getUserId(selectedUser))}
                userUnitId={Number(getUserUnitId(selectedUser))}
                sessionUnitId={Number(unitId)}
                readOnly={
                  Number(getUserId(selectedUser)) === Number(currentUserId)
                }
                disabled={
                  isSaving ||
                  isStatusSaving ||
                  isPasswordSaving ||
                  hasPendingUserUnitChange
                }
                disabledReasonKey={
                  hasPendingUserUnitChange
                    ? 'accessUserRoles.saveOrganization'
                    : undefined
                }
                onSavingChange={setIsRolesSaving}
              />
            </div>

            <div className="admin-user-form__actions">
              <button type="submit" disabled={isSaving || isRolesSaving}>
                {isSaving
                  ? t('common.status.saving')
                  : t('common.actions.save')}
              </button>

              {Number(getUserId(selectedUser)) !== Number(currentUserId) && (
                <button
                  type="button"
                  className={
                    isUserBlocked(selectedUser)
                      ? 'admin-user-form__unblock'
                      : 'admin-user-form__block'
                  }
                  disabled={isStatusSaving || isRolesSaving}
                  onClick={handleToggleUserStatus}
                >
                  {isStatusSaving
                    ? t('common.status.saving')
                    : isUserBlocked(selectedUser)
                      ? t('adminUsers.actions.unblock')
                      : t('adminUsers.actions.block')}
                </button>
              )}

              <button
                type="button"
                onClick={closeUser}
                disabled={isRolesSaving}
              >
                {t('common.actions.close')}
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
                placeholder={t('adminUsers.fields.newPassword')}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />

              <button
                type="button"
                className="admin-user-form__password-toggle"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => setIsPasswordShown((value) => !value)}
                aria-label={
                  isPasswordShown
                    ? t('adminUsers.passwordVisibility.hide')
                    : t('adminUsers.passwordVisibility.show')
                }
                aria-pressed={isPasswordShown}
                title={
                  isPasswordShown
                    ? t('adminUsers.passwordVisibility.hide')
                    : t('adminUsers.passwordVisibility.show')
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

            <div className="admin-user-form__password-control">
              <input
                type={isRepeatedPasswordShown ? 'text' : 'password'}
                placeholder={t('adminUsers.fields.repeatPassword')}
                value={repeatedPassword}
                onChange={(event) => setRepeatedPassword(event.target.value)}
              />

              <button
                type="button"
                className="admin-user-form__password-toggle"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => setIsRepeatedPasswordShown((value) => !value)}
                aria-label={
                  isRepeatedPasswordShown
                    ? t('adminUsers.passwordVisibility.hide')
                    : t('adminUsers.passwordVisibility.show')
                }
                aria-pressed={isRepeatedPasswordShown}
                title={
                  isRepeatedPasswordShown
                    ? t('adminUsers.passwordVisibility.hide')
                    : t('adminUsers.passwordVisibility.show')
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

            <button type="submit" disabled={isPasswordSaving || isRolesSaving}>
              {isPasswordSaving
                ? t('common.status.saving')
                : t('adminUsers.actions.changePassword')}
            </button>
          </form>
        </Modal>
      )}

      {isCreateOpen && (
        <Modal
          isOpen
          title={t('adminUsers.modals.newUser')}
          size="lg"
          overlayClassName="admin-user-editor admin-user-creator"
        >
          <form className="admin-user-form" onSubmit={handleCreateSubmit}>
            <fieldset className="admin-user-form__fields" disabled={isCreating}>
              <label>
                {t('adminUsers.fields.fullName')}
                <input
                  name="name"
                  value={createFormData.name}
                  onChange={handleCreateChange}
                  placeholder={t('adminUsers.placeholders.fullName')}
                />
              </label>

              <label>
                {t('adminUsers.fields.email')}
                <input
                  type="email"
                  name="email"
                  value={createFormData.email}
                  onChange={handleCreateChange}
                />
              </label>

              <label>
                {t('adminUsers.fields.phone')}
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
                  {t('adminUsers.fields.organization')}
                  <select
                    name="unit"
                    value={createFormData.unit}
                    onChange={handleCreateChange}
                    disabled={isCreating}
                  >
                    <option value="">
                      {t('adminUsers.options.selectOrganization')}
                    </option>
                    {organizations.map((unit) => (
                      <option
                        key={getOrganizationId(unit)}
                        value={getOrganizationId(unit)}
                      >
                        {unit.name ||
                          t('adminUsers.organizationWithId', {
                            id: getOrganizationId(unit),
                          })}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <div className="admin-user-form__create-passwords">
                <label className="admin-user-form__create-password">
                  {t('adminUsers.fields.password')}
                  <div className="admin-user-form__password-control">
                    <input
                      type={isCreatePasswordShown ? 'text' : 'password'}
                      name="password"
                      value={createFormData.password}
                      onChange={handleCreateChange}
                    />

                    <button
                      type="button"
                      disabled={isCreating}
                      className="admin-user-form__password-toggle"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() =>
                        setIsCreatePasswordShown((value) => !value)
                      }
                      aria-label={
                        isCreatePasswordShown
                          ? t('adminUsers.passwordVisibility.hide')
                          : t('adminUsers.passwordVisibility.show')
                      }
                      aria-pressed={isCreatePasswordShown}
                      title={
                        isCreatePasswordShown
                          ? t('adminUsers.passwordVisibility.hide')
                          : t('adminUsers.passwordVisibility.show')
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
                  {t('adminUsers.fields.repeatPassword')}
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
                          ? t('adminUsers.passwordVisibility.hide')
                          : t('adminUsers.passwordVisibility.show')
                      }
                      aria-pressed={isCreateRepeatedPasswordShown}
                      title={
                        isCreateRepeatedPasswordShown
                          ? t('adminUsers.passwordVisibility.hide')
                          : t('adminUsers.passwordVisibility.show')
                      }
                    >
                      <img
                        src={
                          isCreateRepeatedPasswordShown
                            ? eyeIcon
                            : eyeClosedIcon
                        }
                        alt=""
                        width="20"
                        height="20"
                      />
                    </button>
                  </div>
                </label>
              </div>

              <UserRolesSelector viewModel={createRoles} />
            </fieldset>
            <div className="admin-user-form__actions">
              <button
                type="submit"
                disabled={isCreating || createRoles.isLoading}
              >
                {isCreating
                  ? t('adminUsers.actions.creating')
                  : t('adminUsers.actions.create')}
              </button>

              <button
                type="button"
                onClick={closeCreateUser}
                disabled={isCreating}
              >
                {t('common.actions.close')}
              </button>
            </div>
          </form>
        </Modal>
      )}

      <ProfileResultModal result={result} onClose={() => setResult(null)} />
    </section>
  )
}
