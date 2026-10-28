export const SUPPORTED_LOCALES = Object.freeze(['ru', 'en'])

export const DEFAULT_LOCALE = 'en'

export const INTL_LOCALES = Object.freeze({
  ru: 'ru-RU',
  en: 'en-US',
})

export function normalizeLocale(value) {
  if (typeof value !== 'string') {
    return null
  }

  const locale = value.trim().toLowerCase().split(/[-_]/)[0]

  return SUPPORTED_LOCALES.includes(locale) ? locale : null
}

export function detectSystemLocale() {
  if (typeof navigator === 'undefined') {
    return DEFAULT_LOCALE
  }

  return normalizeLocale(navigator.language) || DEFAULT_LOCALE
}

export function resolveLocale(preferredLocale) {
  if (preferredLocale === 'auto') {
    return detectSystemLocale()
  }

  return normalizeLocale(preferredLocale) || DEFAULT_LOCALE
}

export function getIntlLocale(locale) {
  const resolvedLocale = resolveLocale(locale)

  return INTL_LOCALES[resolvedLocale]
}
