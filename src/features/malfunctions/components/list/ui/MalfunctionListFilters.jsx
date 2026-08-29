import { useEffect, useState } from 'react'
import DatePicker, { registerLocale } from 'react-datepicker'
import { enUS, ru } from 'date-fns/locale'
import { useTranslation } from '../../../../../shared/lib/localization'
import 'react-datepicker/dist/react-datepicker.css'
import '../../create-form/ui/malfunctionDatePicker.css'

registerLocale('ru', ru)
registerLocale('en', enUS)

const EMPTY_FILTERS = {
  dateStart: null,
  dateFinish: null,
  level: '',
  state: '',
}

function startOfDay(date) {
  const result = new Date(date)

  result.setHours(0, 0, 0, 0)

  return result
}

function endOfDay(date) {
  const result = new Date(date)

  result.setHours(23, 59, 59, 999)

  return result
}

export default function MalfunctionListFilters({ onApply }) {
  const { locale, t } = useTranslation()
  const [form, setForm] = useState(EMPTY_FILTERS)

  useEffect(() => {
    onApply?.({
      dateStart: form.dateStart ? startOfDay(form.dateStart) : null,
      dateFinish: form.dateStart
        ? endOfDay(form.dateFinish ?? form.dateStart)
        : null,
      level: form.level === '' ? null : Number(form.level),
      state: form.state || null,
    })
  }, [form.dateStart, form.dateFinish, form.level, form.state, onApply])

  function changeField(name, value) {
    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function handleReset() {
    setForm(EMPTY_FILTERS)
  }

  return (
    <div className="malfunction-list-filters">
      <div className="malfunction-list-filters__fields">
        <label className="malfunction-list-filters__field">
          <span>{t('malfunctions.list.filters.period')}</span>

          <DatePicker
            selected={form.dateStart}
            onChange={(dates) => {
              const [dateStart = null, dateFinish = null] = dates ?? []

              setForm((current) => ({
                ...current,
                dateStart,
                dateFinish,
              }))
            }}
            selectsRange
            startDate={form.dateStart}
            endDate={form.dateFinish}
            locale={locale === 'ru' ? 'ru' : 'en'}
            dateFormat="dd.MM.yyyy"
            placeholderText={t('malfunctions.list.filters.periodPlaceholder')}
            showMonthDropdown
            showYearDropdown
            dropdownMode="select"
            isClearable
            className="malfunction-list-filters__input"
            calendarClassName="malfunction-date-picker__calendar"
            popperClassName="malfunction-date-picker__popper"
          />
        </label>

        <label className="malfunction-list-filters__field">
          <span>{t('malfunctions.list.filters.level')}</span>

          <select
            value={form.level}
            onChange={(event) => changeField('level', event.target.value)}
          >
            <option value="">{t('malfunctions.list.filters.allLevels')}</option>

            {Array.from({ length: 10 }, (_, level) => (
              <option key={level} value={level}>
                {level + 1}
              </option>
            ))}
          </select>
        </label>

        <label className="malfunction-list-filters__field">
          <span>{t('malfunctions.list.filters.state')}</span>

          <select
            value={form.state}
            onChange={(event) => changeField('state', event.target.value)}
          >
            <option value="">{t('malfunctions.list.filters.allStates')}</option>
            <option value="DETECTED">
              {t('malfunctions.states.detected')}
            </option>
            <option value="IN_PROGRESS">
              {t('malfunctions.states.inProgress')}
            </option>
            <option value="RESOLVED">
              {t('malfunctions.states.resolved')}
            </option>
            <option value="CLOSED">{t('malfunctions.states.closed')}</option>
          </select>
        </label>

        <div className="malfunction-list-filters__actions">
          <button type="button" onClick={handleReset}>
            {t('malfunctions.list.filters.reset')}
          </button>
        </div>
      </div>
    </div>
  )
}
