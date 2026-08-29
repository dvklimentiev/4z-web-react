import { useState } from 'react'
import DatePicker, { registerLocale } from 'react-datepicker'
import { enUS, ru } from 'date-fns/locale'
import 'react-datepicker/dist/react-datepicker.css'

registerLocale('ru', ru)
registerLocale('en', enUS)

function parseInputDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '')

  if (!match) {
    return null
  }

  const [, year, month, day] = match

  return new Date(Number(year), Number(month) - 1, Number(day))
}

function parseDateTime(dateValue, timeValue) {
  const date = parseInputDate(dateValue)
  const timeMatch = /^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(timeValue || '')

  if (!date) {
    return null
  }

  if (timeMatch) {
    const [, hours, minutes, seconds = '00'] = timeMatch

    date.setHours(Number(hours), Number(minutes), Number(seconds), 0)
  }

  return date
}

function copyTime(date, source) {
  const result = new Date(date)

  if (source) {
    result.setHours(
      source.getHours(),
      source.getMinutes(),
      source.getSeconds(),
      0,
    )
  }

  return result
}

function formatInputDate(date) {
  const pad = (value) => String(value).padStart(2, '0')

  return (
    `${date.getFullYear()}-` +
    `${pad(date.getMonth() + 1)}-` +
    `${pad(date.getDate())}`
  )
}

function formatInputTime(date) {
  const pad = (value) => String(value).padStart(2, '0')

  return (
    `${pad(date.getHours())}:` +
    `${pad(date.getMinutes())}:` +
    `${pad(date.getSeconds())}`
  )
}

export default function DatasetPeriodPicker({
  startValue,
  startTimeValue,
  finishValue,
  finishTimeValue,
  minValue,
  maxValue,
  locale,
  placeholder,
  onChange,
}) {
  const externalRange = [
    parseDateTime(startValue, startTimeValue),
    parseDateTime(finishValue, finishTimeValue),
  ]

  const [draftRange, setDraftRange] = useState(null)
  const range = draftRange ?? externalRange

  const handleChange = ([nextStart, nextFinish], event) => {
    let startDate = nextStart
    let finishDate = nextFinish

    // При выборе новой даты сохраняем время соответствующей границы.
    if (event && startDate && !finishDate) {
      startDate = copyTime(startDate, parseDateTime(startValue, startTimeValue))
    }

    if (event && finishDate) {
      finishDate = copyTime(
        finishDate,
        parseDateTime(finishValue, finishTimeValue),
      )
    }

    setDraftRange([startDate, finishDate])

    if (startDate && finishDate) {
      onChange(
        formatInputDate(startDate),
        formatInputTime(startDate),
        formatInputDate(finishDate),
        formatInputTime(finishDate),
      )
    }
  }

  const handleCalendarClose = () => {
    setDraftRange(null)
  }

  return (
    <DatePicker
      selectsRange
      startDate={range[0]}
      endDate={range[1]}
      minDate={parseInputDate(minValue)}
      maxDate={parseInputDate(maxValue)}
      onChange={handleChange}
      onCalendarClose={handleCalendarClose}
      locale={locale === 'ru' ? 'ru' : 'en'}
      dateFormat="dd.MM.yyyy HH:mm"
      rangeSeparator=" — "
      placeholderText={placeholder}
      monthsShown={1}
      showMonthDropdown
      showYearDropdown
      dropdownMode="select"
      className="dataset-period-picker__input"
      wrapperClassName="dataset-period-picker"
      calendarClassName="dataset-period-picker__calendar"
      popperClassName="dataset-period-picker__popper"
    />
  )
}
