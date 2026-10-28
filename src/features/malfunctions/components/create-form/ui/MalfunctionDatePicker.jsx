import DatePicker, { registerLocale } from 'react-datepicker'
import { enUS, ru } from 'date-fns/locale'
import 'react-datepicker/dist/react-datepicker.css'
import './malfunctionDatePicker.css'

registerLocale('ru', ru)
registerLocale('en', enUS)

function parseDate(value) {
  if (!value) {
    return null
  }

  const date = new Date(value)

  return Number.isNaN(date.getTime()) ? null : date
}

export default function MalfunctionDatePicker({
  id,
  value,
  locale,
  placeholder,
  timeCaption,
  onChange,
}) {
  return (
    <DatePicker
      id={id}
      name="date"
      selected={parseDate(value)}
      onChange={(date) => {
        onChange(date ? date.toISOString() : '')
      }}
      locale={locale === 'ru' ? 'ru' : 'en'}
      dateFormat="dd.MM.yyyy HH:mm"
      timeFormat="HH:mm"
      timeIntervals={15}
      timeCaption={timeCaption}
      placeholderText={placeholder}
      showTimeSelect
      showMonthDropdown
      showYearDropdown
      dropdownMode="select"
      isClearable
      className="malfunction-date-picker__input"
      calendarClassName="malfunction-date-picker__calendar"
      popperClassName="malfunction-date-picker__popper"
    />
  )
}
