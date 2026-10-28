import { useEffect, useMemo, useState } from 'react'
import Modal from '../shared/ui/modal/Modal'
import {
  findAdminOrganizations,
  getAdminOrganization,
  updateAdminOrganization,
} from '../features/admin-organizations/api/adminOrganizationsApi'
import './adminOrganizationsPage.css'
import { useTranslation } from '../shared/lib/localization'

function createForm(unit = {}) {
  return {
    name: unit.name || '',
    fullname: unit.fullname || '',
    inn: unit.inn || '',
    kpp: unit.kpp || '',
    ogrn: unit.ogrn || '',
    email: unit.email || '',
    phone1: unit.phone1 || '',
    realaddress: unit.realaddress || '',
    contact_name: unit.contact_name || '',
    web: unit.web || '',
    comment: unit.comment || '',
  }
}

function getUnitId(unit) {
  return unit?.id ?? unit?.wuid
}

const ADMIN_ORGANIZATIONS_ERROR_KEYS = {
  action: 'adminOrganizations.errors.action',
  load: 'adminOrganizations.errors.load',
  detailLoad: 'adminOrganizations.errors.detailLoad',
  notFound: 'adminOrganizations.errors.notFound',
  save: 'adminOrganizations.errors.save',
}

export default function AdminOrganizationsPage() {
  const { t } = useTranslation()
  const [organizations, setOrganizations] = useState([])
  const [search, setSearch] = useState('')
  const [selectedOrganization, setSelectedOrganization] = useState(null)
  const [form, setForm] = useState(() => createForm())
  const [isLoading, setIsLoading] = useState(true)
  const [isDetailLoading, setIsDetailLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState(null)
  const [status, setStatus] = useState('')

  const errorText = error
    ? error.message ||
      t(
        ADMIN_ORGANIZATIONS_ERROR_KEYS[error.code] ||
          ADMIN_ORGANIZATIONS_ERROR_KEYS.action,
      )
    : ''

  const filteredOrganizations = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) return organizations

    return organizations.filter((unit) =>
      [unit.name, unit.fullname, unit.inn, unit.email, unit.phone1]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query)),
    )
  }, [organizations, search])

  useEffect(() => {
    let isActive = true

    findAdminOrganizations({ page: 0 })
      .then((data) => {
        if (isActive) {
          setOrganizations(data)
        }
      })
      .catch((err) => {
        if (isActive) {
          setError(err)
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false)
        }
      })

    return () => {
      isActive = false
    }
  }, [])

  async function openOrganization(unit) {
    const id = getUnitId(unit)

    setSelectedOrganization(unit)
    setForm(createForm(unit))
    setIsDetailLoading(true)
    setError(null)

    try {
      const data = await getAdminOrganization(id)
      setSelectedOrganization(data)
      setForm(createForm(data))
    } catch (err) {
      setError(err)
    } finally {
      setIsDetailLoading(false)
    }
  }

  function closeOrganization() {
    setSelectedOrganization(null)
    setStatus('')
  }

  function handleChange(event) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const id = getUnitId(selectedOrganization)

    if (!id) {
      setError({
        code: 'notFound',
        message: '',
      })
      return
    }

    setIsSaving(true)
    setError(null)
    setStatus('')

    try {
      await updateAdminOrganization(id, form)

      setOrganizations((current) =>
        current.map((unit) =>
          getUnitId(unit) === id ? { ...unit, ...form } : unit,
        ),
      )

      setSelectedOrganization((current) => ({ ...current, ...form }))
      setStatus('common.status.saved')
    } catch (err) {
      setError(err)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <section className="admin-organizations-page">
      <header className="admin-organizations-page__header">
        <div>
          <h1>{t('adminOrganizations.title')}</h1>
          <p>
            {t('adminOrganizations.total', {
              count: organizations.length,
            })}
          </p>
        </div>

        <input
          className="admin-organizations-page__search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={t('adminOrganizations.searchPlaceholder')}
        />
      </header>

      {errorText && (
        <div className="admin-organizations-page__error">{errorText}</div>
      )}

      <div className="admin-organizations-table">
        <div className="admin-organizations-table__head">
          <span>{t('adminOrganizations.organization')}</span>
          <span>{t('adminOrganizations.columns.inn')}</span>
          <span>{t('adminOrganizations.columns.email')}</span>
          <span>{t('adminOrganizations.columns.phone')}</span>
          <span>{t('adminOrganizations.columns.contact')}</span>
        </div>

        {filteredOrganizations.map((unit) => (
          <button
            type="button"
            className="admin-organizations-table__row"
            key={getUnitId(unit)}
            onClick={() => openOrganization(unit)}
          >
            <span>
              <strong>{unit.name || '-'}</strong>
              <small>{unit.fullname || '-'}</small>
            </span>
            <span>{unit.inn || '-'}</span>
            <span>{unit.email || '-'}</span>
            <span>{unit.phone1 || '-'}</span>
            <span>{unit.contact_name || '-'}</span>
          </button>
        ))}

        {isLoading && (
          <div className="admin-organizations-table__empty">
            {t('adminOrganizations.states.loadingList')}
          </div>
        )}

        {!isLoading && !filteredOrganizations.length && (
          <div className="admin-organizations-table__empty">
            {t('adminOrganizations.states.empty')}
          </div>
        )}
      </div>

      {selectedOrganization && (
        <Modal isOpen title={t('adminOrganizations.organization')} size="lg">
          {isDetailLoading ? (
            <div className="admin-organizations-table__empty">
              {t('adminOrganizations.states.loadingDetail')}
            </div>
          ) : (
            <form className="admin-organization-form" onSubmit={handleSubmit}>
              <div className="admin-organization-form__fields">
                <label>
                  {t('adminOrganizations.fields.name')}
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  {t('adminOrganizations.fields.fullName')}
                  <input
                    name="fullname"
                    value={form.fullname}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  {t('adminOrganizations.fields.inn')}
                  <input name="inn" value={form.inn} onChange={handleChange} />
                </label>

                <label>
                  {t('adminOrganizations.fields.kpp')}
                  <input name="kpp" value={form.kpp} onChange={handleChange} />
                </label>

                <label>
                  {t('adminOrganizations.fields.ogrn')}
                  <input
                    name="ogrn"
                    value={form.ogrn}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  {t('adminOrganizations.fields.email')}
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  {t('adminOrganizations.fields.phone')}
                  <input
                    name="phone1"
                    value={form.phone1}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  {t('adminOrganizations.fields.address')}
                  <input
                    name="realaddress"
                    value={form.realaddress}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  {t('adminOrganizations.fields.contactName')}
                  <input
                    name="contact_name"
                    value={form.contact_name}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  {t('adminOrganizations.fields.website')}
                  <input name="web" value={form.web} onChange={handleChange} />
                </label>

                <label className="admin-organization-form__wide">
                  {t('adminOrganizations.fields.comment')}
                  <textarea
                    name="comment"
                    value={form.comment}
                    onChange={handleChange}
                  />
                </label>
              </div>

              {status && (
                <div className="admin-organizations-page__status">
                  {t(status)}
                </div>
              )}

              <div className="admin-organization-form__actions">
                <button type="submit" disabled={isSaving}>
                  {isSaving
                    ? t('common.status.saving')
                    : t('common.actions.save')}
                </button>

                <button type="button" onClick={closeOrganization}>
                  {t('common.actions.close')}
                </button>
              </div>
            </form>
          )}
        </Modal>
      )}
    </section>
  )
}
