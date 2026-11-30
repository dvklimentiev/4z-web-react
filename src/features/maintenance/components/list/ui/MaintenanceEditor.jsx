import { useEffect, useMemo, useRef, useState } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import { useTranslation } from '../../../../../shared/lib/localization'
import MaintenanceRemoteAPI from '../../../model/remoteAPI'
import MaintenanceStatus from '../../../model/data/MaintenanceStatus'
import MalfunctionDatePicker from '../../../../malfunctions/components/create-form/ui/MalfunctionDatePicker'
import useMaintenanceCatalog from './useMaintenanceCatalog'
import { readDate } from './maintenanceFilters'
import '../../create-form/ui/maintenanceCreateForm.css'

export default function MaintenanceEditor({
  kind = 'work',
  initialData = null,
  unitId,
  equipmentId,
  isAdmin = false,
  onSuccess,
  onCancel,
}) {
  const { t, locale } = useTranslation()
  const api = useMemo(() => new MaintenanceRemoteAPI(ajwsx), [])

  const isType = kind === 'type'
  const editing = initialData !== null
  const unit = Number(unitId)
  const initialDate = readDate(initialData?.date)?.toISOString() || ''

  const [form, setForm] = useState(() => ({
    name: initialData?.name || '',
    description: initialData?.description || '',
    type: String(initialData?.type ?? ''),
    date: initialDate,
    status: initialData?.status ?? MaintenanceStatus.UPCOMING,
  }))

  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const pending = useRef(false)
  const mounted = useRef(false)

  const catalog = useMaintenanceCatalog(unitId, !isType)

  const validUnit = Number.isInteger(unit) && unit > 0
  const sameScope =
    !editing ||
    (isType && initialData.unit == null) ||
    Number(initialData.unit) === unit

  const validEquipment =
    Number.isInteger(Number(equipmentId)) && Number(equipmentId) > 0

  const canSave =
    validUnit &&
    sameScope &&
    (isType ? isAdmin === true : editing || validEquipment)

  const selectedTypeExists = catalog.items.some(
    (item) => Number(item.id) === Number(form.type),
  )

  const unchangedType =
    editing && Number(form.type) === Number(initialData.type)

  useEffect(() => {
    mounted.current = true

    return () => {
      mounted.current = false
    }
  }, [])

  function change(event) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function submit(event) {
    event.preventDefault()

    if (pending.current || !canSave) return

    if (!form.name.trim()) {
      setError(t('maintenance.create.nameRequired'))
      return
    }

    if (!isType && !selectedTypeExists && !unchangedType) {
      setError(t('maintenance.create.typeRequired'))
      return
    }

    pending.current = true
    setSending(true)
    setError('')

    try {
      let savedId = initialData?.id

      if (isType) {
        if (editing) {
          await api.updateType(savedId, form)
        } else {
          savedId = await api.createType({ unit, ...form })
        }
      } else if (editing) {
        const changes = {
          name: form.name,
          description: form.description,
          type: form.type,
        }

        if (form.date !== initialDate) {
          changes.date = form.date
        }

        const initialStatus = initialData.status ?? MaintenanceStatus.UPCOMING

        if (form.status !== initialStatus) {
          changes.status = form.status
        }

        await api.update(savedId, changes)
      } else {
        savedId = await api.create({
          ...form,
          unit,
          equipment: equipmentId,
        })
      }

      if (mounted.current) onSuccess(savedId)
    } catch (failure) {
      if (mounted.current) {
        setError(failure.message || t('maintenance.create.failed'))
      }
    } finally {
      pending.current = false

      if (mounted.current) setSending(false)
    }
  }

  const titleKey = isType
    ? editing
      ? 'maintenance.manage.editType'
      : 'maintenance.create.typeTitle'
    : editing
      ? 'maintenance.manage.editWork'
      : 'maintenance.create.title'

  return (
    <form className="maintenance-create" onSubmit={submit}>
      <h3>{t(titleKey)}</h3>

      {!canSave && (
        <p className="maintenance-create__error" role="alert">
          {t(
            isType && !isAdmin
              ? 'maintenance.manage.denied'
              : 'maintenance.errors.scopeRequired',
          )}
        </p>
      )}

      <fieldset disabled={sending}>
        {!isType && (
          <>
            <label>
              {t('maintenance.create.type')}

              <select
                name="type"
                value={form.type}
                onChange={change}
                required
                disabled={catalog.isLoading}
              >
                <option value="">{t('maintenance.create.chooseType')}</option>

                {editing &&
                  !catalog.items.some(
                    (item) => Number(item.id) === Number(initialData.type),
                  ) && (
                    <option value={String(initialData.type)}>
                      {t('maintenance.filters.typeFallback', {
                        id: initialData.type,
                      })}
                    </option>
                  )}

                {catalog.items.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>

            {catalog.isLoading && (
              <p role="status">{t('maintenance.create.typesLoading')}</p>
            )}

            {catalog.error && (
              <div>
                <p className="maintenance-create__error" role="alert">
                  {t('maintenance.create.typesFailed')}
                </p>

                <button
                  type="button"
                  className="maintenance-control"
                  onClick={catalog.reload}
                >
                  {t('maintenance.refresh')}
                </button>
              </div>
            )}

            {!catalog.isLoading && !catalog.error && !catalog.items.length && (
              <p>
                {t(
                  isAdmin
                    ? 'maintenance.manage.emptyForAdmin'
                    : 'maintenance.create.typesEmptyForUser',
                )}
              </p>
            )}
          </>
        )}

        {!isType && (
          <label>
            {t('maintenance.fields.status')}

            <select
              name="status"
              value={form.status}
              onChange={change}
              required
            >
              {Object.values(MaintenanceStatus).map((status) => (
                <option key={status} value={status}>
                  {t(`maintenance.statuses.${status}`)}
                </option>
              ))}
            </select>
          </label>
        )}

        <label>
          {t('maintenance.create.name')}
          <input name="name" value={form.name} onChange={change} required />
        </label>

        <label>
          {t('maintenance.create.description')}
          <textarea
            name="description"
            value={form.description}
            onChange={change}
            rows={5}
          />
        </label>

        {!isType && (
          <label>
            {t('maintenance.create.date')}

            <MalfunctionDatePicker
              value={form.date}
              locale={locale}
              placeholder={t('malfunctions.create.datePlaceholder')}
              timeCaption={t('malfunctions.create.timeCaption')}
              onChange={(date) => setForm((current) => ({ ...current, date }))}
            />
          </label>
        )}

        {error && (
          <p className="maintenance-create__error" role="alert">
            {error}
          </p>
        )}

        <div className="maintenance-create__actions">
          <button
            type="button"
            className="maintenance-control"
            onClick={onCancel}
          >
            {t('common.actions.cancel')}
          </button>

          <button
            type="submit"
            className="maintenance-control maintenance-control--primary"
            disabled={
              !canSave ||
              !form.name.trim() ||
              (!isType && !selectedTypeExists && !unchangedType)
            }
          >
            {t(
              sending
                ? 'maintenance.create.sending'
                : 'maintenance.manage.save',
            )}
          </button>
        </div>
      </fieldset>
    </form>
  )
}
