import DatePicker from 'react-datepicker'

function parseTime(value) {
  const match = /^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(value || '')

  if (!match) {
    return null
  }

  const [, hours, minutes, seconds = '00'] = match
  const date = new Date()

  date.setHours(Number(hours), Number(minutes), Number(seconds), 0)

  return date
}

function formatTime(date) {
  const pad = (value) => String(value).padStart(2, '0')

  return `${pad(date.getHours())}:${pad(date.getMinutes())}:00`
}

export default function DatasetTimePicker({
  value,
  locale,
  timeCaption,
  ariaLabel,
  onChange,
}) {
  return (
    <DatePicker
      selected={parseTime(value)}
      onChange={(date) => {
        if (date) {
          onChange(formatTime(date))
        }
      }}
      locale={locale === 'ru' ? 'ru' : 'en'}
      dateFormat="HH:mm"
      timeFormat="HH:mm"
      timeIntervals={15}
      timeCaption={timeCaption}
      showTimeSelect
      showTimeSelectOnly
      aria-label={ariaLabel}
      className="dataset-time-picker__input"
      wrapperClassName="dataset-time-picker"
      calendarClassName="dataset-period-picker__calendar"
      popperClassName="dataset-period-picker__popper"
    />
  )
}
