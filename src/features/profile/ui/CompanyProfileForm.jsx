import { useEffect, useState } from 'react'
import { fetchCompanyProfile, updateCompanyProfile } from '../api/profileApi'
import Loader from '../../../shared/ui/loader/Loader'

function createForm(profile = {}) {
  return {
    name: profile.name || '',
    fullname: profile.fullname || '',
    inn: profile.inn || '',
    kpp: profile.kpp || '',
    ogrn: profile.ogrn || '',
    email: profile.email || '',
    phone1: profile.phone1 || '',
    realaddress: profile.realaddress || '',
    contact_name: profile.contact_name || '',
    comment: profile.comment || '',
    web: profile.web || '',
  }
}

export default function CompanyProfileForm({
  unit,
  onUnitChange,
  onResult,
  onClose,
}) {
  const unitId = typeof unit === 'object' ? (unit?.id ?? unit?.wuid) : unit

  const [form, setForm] = useState(() =>
    createForm(typeof unit === 'object' ? unit : {}),
  )
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!unitId) {
      return
    }

    let isCancelled = false

    async function loadCompany() {
      try {
        const company = await fetchCompanyProfile(unitId)

        if (!isCancelled) {
          setForm(createForm(company))
        }
      } catch (requestError) {
        if (!isCancelled) {
          setError(requestError.message)
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false)
        }
      }
    }

    loadCompany()

    return () => {
      isCancelled = true
    }
  }, [unitId])

  function handleChange(event) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setStatus('')

    if (!unitId) {
      onResult?.({
        type: 'error',
        message: 'Не найден идентификатор организации',
      })
      return
    }

    if (!form.name.trim()) {
      onResult?.({
        type: 'error',
        message: 'Введите наименование организации',
      })
      return
    }

    setIsSaving(true)

    try {
      await updateCompanyProfile(unitId, form)

      const savedCompany = await fetchCompanyProfile(unitId)

      const isSaved = Object.entries(form).every(
        ([field, value]) =>
          String(savedCompany[field] ?? '') === String(value ?? ''),
      )

      if (!isSaved) {
        throw new Error('Сервер принял запрос, но не сохранил изменения')
      }

      setForm(createForm(savedCompany))
      onUnitChange?.(savedCompany)
      onResult?.({ type: 'success' })
    } catch (requestError) {
      onResult?.({
        type: 'error',
        message: requestError.message,
      })
    } finally {
      setIsSaving(false)
    }
  }

  if (!unitId) {
    return (
      <p className="profile-modal__error">
        Не найден идентификатор организации
      </p>
    )
  }

  if (isLoading) {
    return <Loader className="profile-modal__loader" />
  }

  return (
    <form className="company-profile-form" onSubmit={handleSubmit}>
      <div className="company-profile-form__fields">
        <label>
          Наименование организации
          <input name="name" value={form.name} onChange={handleChange} />
        </label>

        <label>
          Полное наименование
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
          <input name="ogrn" value={form.ogrn} onChange={handleChange} />
        </label>

        <label>
          Электронная почта
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </label>

        <label>
          Телефон
          <input name="phone1" value={form.phone1} onChange={handleChange} />
        </label>

        <label>
          Адрес для корреспонденции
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
          URL
          <input
            type="url"
            name="web"
            value={form.web}
            onChange={handleChange}
          />
        </label>

        <label className="company-profile-form__comment">
          Комментарий
          <textarea
            name="comment"
            value={form.comment}
            onChange={handleChange}
          />
        </label>
      </div>

      {status && <p className="profile-modal__status">{status}</p>}
      {error && <p className="profile-modal__error">{error}</p>}

      <div className="company-profile-form__actions">
        <button type="submit" disabled={isSaving}>
          {isSaving ? 'Сохранение...' : 'Сохранить'}
        </button>

        <button type="button" onClick={onClose}>
          Закрыть
        </button>
      </div>
    </form>
  )
}
