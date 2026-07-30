import { useEffect, useMemo, useState } from 'react'
import Modal from '../shared/ui/modal/Modal'
import {
  findAdminOrganizations,
  getAdminOrganization,
  updateAdminOrganization,
} from '../features/admin-organizations/api/adminOrganizationsApi'
import './adminOrganizationsPage.css'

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

export default function AdminOrganizationsPage() {
  const [organizations, setOrganizations] = useState([])
  const [search, setSearch] = useState('')
  const [selectedOrganization, setSelectedOrganization] = useState(null)
  const [form, setForm] = useState(() => createForm())
  const [isLoading, setIsLoading] = useState(true)
  const [isDetailLoading, setIsDetailLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')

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
          setError(err.message)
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
    setError('')

    try {
      const data = await getAdminOrganization(id)
      setSelectedOrganization(data)
      setForm(createForm(data))
    } catch (err) {
      setError(err.message)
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
      setError('Не найдена организация')
      return
    }

    setIsSaving(true)
    setError('')
    setStatus('')

    try {
      await updateAdminOrganization(id, form)

      setOrganizations((current) =>
        current.map((unit) =>
          getUnitId(unit) === id ? { ...unit, ...form } : unit,
        ),
      )

      setSelectedOrganization((current) => ({ ...current, ...form }))
      setStatus('Сохранено')
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <section className="admin-organizations-page">
      <header className="admin-organizations-page__header">
        <div>
          <h1>Организации</h1>
          <p>{organizations.length} всего</p>
        </div>

        <input
          className="admin-organizations-page__search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Поиск"
        />
      </header>

      {error && <div className="admin-organizations-page__error">{error}</div>}

      <div className="admin-organizations-table">
        <div className="admin-organizations-table__head">
          <span>Организация</span>
          <span>ИНН</span>
          <span>Email</span>
          <span>Телефон</span>
          <span>Контакт</span>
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
            Загрузка организаций...
          </div>
        )}

        {!isLoading && !filteredOrganizations.length && (
          <div className="admin-organizations-table__empty">
            Организации не найдены
          </div>
        )}
      </div>

      {selectedOrganization && (
        <Modal isOpen title="Организация" size="lg">
          {isDetailLoading ? (
            <div className="admin-organizations-table__empty">
              Загрузка организации...
            </div>
          ) : (
            <form className="admin-organization-form" onSubmit={handleSubmit}>
              <div className="admin-organization-form__fields">
                <label>
                  Название
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Полное название
                  <input
                    name="fullname"
                    value={form.fullname}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  ИНН
                  <input name="inn" value={form.inn} onChange={handleChange} />
                </label>

                <label>
                  КПП
                  <input name="kpp" value={form.kpp} onChange={handleChange} />
                </label>

                <label>
                  ОГРН
                  <input
                    name="ogrn"
                    value={form.ogrn}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Email
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Телефон
                  <input
                    name="phone1"
                    value={form.phone1}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Адрес
                  <input
                    name="realaddress"
                    value={form.realaddress}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Контактное лицо
                  <input
                    name="contact_name"
                    value={form.contact_name}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Сайт
                  <input name="web" value={form.web} onChange={handleChange} />
                </label>

                <label className="admin-organization-form__wide">
                  Комментарий
                  <textarea
                    name="comment"
                    value={form.comment}
                    onChange={handleChange}
                  />
                </label>
              </div>

              {status && (
                <div className="admin-organizations-page__status">{status}</div>
              )}

              <div className="admin-organization-form__actions">
                <button type="submit" disabled={isSaving}>
                  {isSaving ? 'Сохранение...' : 'Сохранить'}
                </button>

                <button type="button" onClick={closeOrganization}>
                  Закрыть
                </button>
              </div>
            </form>
          )}
        </Modal>
      )}
    </section>
  )
}
