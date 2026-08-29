import { createContext, useContext, useEffect, useMemo } from 'react'
import { createTranslator } from './translate'
import { getIntlLocale, resolveLocale } from './locale'

const LocalizationContext = createContext(null)
export function LocalizationProvider({ locale, children }) {
  const resolvedLocale = resolveLocale(locale)

  const value = useMemo(
    () => ({
      locale: resolvedLocale,
      intlLocale: getIntlLocale(resolvedLocale),
      t: createTranslator(resolvedLocale),
    }),
    [resolvedLocale],
  )

  useEffect(() => {
    document.documentElement.lang = resolvedLocale
  }, [resolvedLocale])

  return (
    <LocalizationContext.Provider value={value}>
      {children}
    </LocalizationContext.Provider>
  )
}
// eslint-disable-next-line react-refresh/only-export-components
export function useTranslation() {
  const localization = useContext(LocalizationContext)

  if (!localization) {
    throw new Error('useTranslation must be used inside LocalizationProvider')
  }

  return localization
}
