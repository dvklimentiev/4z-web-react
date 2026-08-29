import { DEFAULT_LOCALE, getIntlLocale, resolveLocale } from './locale'
import { translations } from './translations'

function getTranslation(dictionary, key) {
  return key.split('.').reduce((currentValue, keyPart) => {
    if (
      !currentValue ||
      typeof currentValue !== 'object' ||
      !Object.hasOwn(currentValue, keyPart)
    ) {
      return undefined
    }

    return currentValue[keyPart]
  }, dictionary)
}

function selectPlural(message, locale, parameters) {
  if (typeof message === 'string') {
    return message
  }

  if (
    !message ||
    typeof message !== 'object' ||
    typeof parameters.count !== 'number'
  ) {
    return null
  }

  const pluralCategory = new Intl.PluralRules(getIntlLocale(locale)).select(
    parameters.count,
  )

  return message[pluralCategory] || message.other || null
}

function interpolate(message, parameters) {
  return message.replace(/\{\{(\w+)\}\}/g, (placeholder, name) => {
    if (!Object.hasOwn(parameters, name)) {
      return placeholder
    }

    return String(parameters[name])
  })
}

export function translate(locale, key, parameters = {}) {
  const resolvedLocale = resolveLocale(locale)

  const currentMessage = selectPlural(
    getTranslation(translations[resolvedLocale], key),
    resolvedLocale,
    parameters,
  )

  const fallbackMessage = selectPlural(
    getTranslation(translations[DEFAULT_LOCALE], key),
    DEFAULT_LOCALE,
    parameters,
  )

  const message = currentMessage || fallbackMessage

  if (!message) {
    return key
  }

  return interpolate(message, parameters)
}

export function createTranslator(locale) {
  const resolvedLocale = resolveLocale(locale)

  return (key, parameters) => translate(resolvedLocale, key, parameters)
}
