import { useState } from 'react'
import DatePicker, { registerLocale } from 'react-datepicker'
import { enUS, ru } from 'date-fns/locale'
import { useTranslation } from '../../../../../shared/lib/localization'
import 'react-datepicker/dist/react-datepicker.css'
import './calendarWidget.css'

registerLocale('ru', ru)
registerLocale('en', enUS)

function formatDateKey(date) {
  const pad = (value) => String(value).padStart(2, '0')

  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
  ].join('-')
}

function getNotesByDate(settings) {
  const notes = settings?.notesByDate

  if (!notes || typeof notes !== 'object' || Array.isArray(notes)) {
    return {}
  }

  return notes
}

export default function CalendarWidget({ settings = {}, onSettingsChange }) {
  const { t, locale, intlLocale } = useTranslation()
  const notesByDate = getNotesByDate(settings)

  const [selectedDate, setSelectedDate] = useState(() => new Date())
  const [draftNote, setDraftNote] = useState(
    () => notesByDate[formatDateKey(new Date())] ?? '',
  )

  const selectedDateKey = formatDateKey(selectedDate)
  const savedNote = notesByDate[selectedDateKey] ?? ''

  const selectedDateLabel = new Intl.DateTimeFormat(intlLocale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(selectedDate)

  function handleDateChange(date) {
    if (!date) {
      return
    }

    setSelectedDate(date)
    setDraftNote(notesByDate[formatDateKey(date)] ?? '')
  }

  function handleCompactDateChange(event) {
    const [year, month, day] = event.target.value.split('-').map(Number)

    if (!year || !month || !day) {
      return
    }

    handleDateChange(new Date(year, month - 1, day))
  }

  function handleSave() {
    const note = draftNote.trim()
    const nextNotesByDate = {
      ...notesByDate,
    }

    if (note) {
      nextNotesByDate[selectedDateKey] = note
    } else {
      delete nextNotesByDate[selectedDateKey]
    }

    setDraftNote(note)
    onSettingsChange?.({
      notesByDate: nextNotesByDate,
    })
  }

  function handleDelete() {
    const nextNotesByDate = {
      ...notesByDate,
    }

    delete nextNotesByDate[selectedDateKey]

    setDraftNote('')
    onSettingsChange?.({
      notesByDate: nextNotesByDate,
    })
  }

  return (
    <article className="calendar-widget">
      <header className="calendar-widget__header">
        <h2 className="calendar-widget__title">
          {t('dashboard.widgets.calendar.title')}
        </h2>
      </header>

      <div className="calendar-widget__content">
        <div className="calendar-widget__picker">
          <DatePicker
            inline
            selected={selectedDate}
            onChange={handleDateChange}
            locale={locale === 'ru' ? 'ru' : 'en'}
            calendarClassName="calendar-widget__calendar"
            dayClassName={(date) =>
              notesByDate[formatDateKey(date)]
                ? 'calendar-widget__day--with-note'
                : undefined
            }
          />
        </div>

        <div className="calendar-widget__editor">
          <input
            type="date"
            className="calendar-widget__compact-date"
            value={selectedDateKey}
            aria-label={t('dashboard.calendar.selectDate')}
            onChange={handleCompactDateChange}
          />
          <label
            className="calendar-widget__label"
            htmlFor={`calendar-note-${selectedDateKey}`}
          >
            {selectedDateLabel}
          </label>

          <textarea
            id={`calendar-note-${selectedDateKey}`}
            className="calendar-widget__textarea"
            value={draftNote}
            maxLength={1000}
            placeholder={t('dashboard.calendar.notePlaceholder')}
            onChange={(event) => setDraftNote(event.target.value)}
          />

          <div className="calendar-widget__actions">
            {savedNote && (
              <button
                type="button"
                className="calendar-widget__button calendar-widget__button--danger"
                onClick={handleDelete}
              >
                {t('common.actions.delete')}
              </button>
            )}

            <button
              type="button"
              className="calendar-widget__button calendar-widget__button--primary"
              disabled={draftNote.trim() === savedNote}
              onClick={handleSave}
            >
              {t('common.actions.save')}
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
