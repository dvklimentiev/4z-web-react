import { DEFAULT_LOCALE, SUPPORTED_LOCALES, resolveLocale } from './locale'

function getStringValue(value, locale) {
  const text = value?.[locale]

  return typeof text === 'string' ? text : null
}

export function getLocalizedText(value, locale) {
  if (typeof value === 'string') {
    return value
  }

  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return ''
  }

  const resolvedLocale = resolveLocale(locale)

  const currentText = getStringValue(value, resolvedLocale)

  if (currentText !== null) {
    return currentText
  }

  const fallbackText = getStringValue(value, DEFAULT_LOCALE)

  if (fallbackText !== null) {
    return fallbackText
  }

  for (const supportedLocale of SUPPORTED_LOCALES) {
    const availableText = getStringValue(value, supportedLocale)

    if (availableText !== null) {
      return availableText
    }
  }

  return ''
}
