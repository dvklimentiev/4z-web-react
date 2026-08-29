import { useLayoutEffect } from 'react'
import Preferences from 'Lib/preferences/index.js'
import { useApplicationSettings } from '../../features/settings/model/useApplicationSettings'
import {
  LocalizationProvider,
  resolveLocale,
} from '../../shared/lib/localization'

export default function ApplicationLocalizationProvider({ children }) {
  const settings = useApplicationSettings()
  const locale = resolveLocale(settings.language)

  useLayoutEffect(() => {
    Preferences.G_LOC = locale
    window.G_LOC = locale
  }, [locale])

  return <LocalizationProvider locale={locale}>{children}</LocalizationProvider>
}
