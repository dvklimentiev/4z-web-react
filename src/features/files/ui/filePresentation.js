export function httpUrl(value) {
  return typeof value === 'string' && /^https?:\/\//i.test(value)
    ? value
    : undefined
}

export function formatFileSize(size, locale) {
  const units = ['byte', 'kilobyte', 'megabyte', 'gigabyte']
  let amount = size
  let index = 0

  while (amount >= 1000 && index < units.length - 1) {
    amount /= 1000
    index += 1
  }

  return new Intl.NumberFormat(locale, {
    style: 'unit',
    unit: units[index],
    unitDisplay: 'short',
    maximumFractionDigits: index === 0 ? 0 : 1,
  }).format(amount)
}

export function formatFileDate(value, locale) {
  if (!value) return '—'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return '—'

  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(date)
}

export function shouldSelectFile(event) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return false
  }

  if (
    event.target.closest(
      'a, button, input, select, textarea, [role="button"], [contenteditable="true"]',
    )
  ) {
    return false
  }

  return !window.getSelection()?.toString()
}
