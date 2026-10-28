import DatePicker, { registerLocale } from 'react-datepicker'
import { enUS, ru } from 'date-fns/locale'
import 'react-datepicker/dist/react-datepicker.css'

registerLocale('ru', ru)
registerLocale('en', enUS)

function parseDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '')

  if (!match) return null

  const [, year, month, day] = match
  const date = new Date(Number(year), Number(month) - 1, Number(day))

  if (
    date.getFullYear() !== Number(year) ||
    date.getMonth() !== Number(month) - 1 ||
    date.getDate() !== Number(day)
  ) {
    return null
  }

  return date
}

function formatDate(date) {
  const pad = (value) => String(value).padStart(2, '0')

  return (
    `${date.getFullYear()}-` +
    `${pad(date.getMonth() + 1)}-` +
    `${pad(date.getDate())}`
  )
}

export default function DatasetDatePicker({
  id,
  value,
  minValue,
  maxValue,
  locale,
  onChange,
}) {
  return (
    <DatePicker
      id={id}
      selected={parseDate(value)}
      minDate={parseDate(minValue)}
      maxDate={parseDate(maxValue)}
      onChange={(date) => {
        if (date) {
          onChange(formatDate(date))
        }
      }}
      locale={locale === 'ru' ? 'ru' : 'en'}
      dateFormat="dd.MM.yyyy"
      autoComplete="off"
      strictParsing
      showMonthDropdown
      showYearDropdown
      dropdownMode="select"
      shouldCloseOnSelect
      portalId="archive-calendar-portal"
      className="dataset-date-picker__input"
      wrapperClassName="dataset-date-picker"
      calendarClassName="dataset-period-picker__calendar"
      popperClassName="dataset-period-picker__popper"
    />
  )
}
