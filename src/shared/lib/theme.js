import { getSystemState, updateSystemState } from './systemState'

export const DEFAULT_THEME = 'light'

export function resolveTheme(theme) {
  return theme === 'dark' ? 'dark' : DEFAULT_THEME
}

export function getTheme() {
  return resolveTheme(getSystemState().layout.theme)
}

export function applyTheme(theme) {
  const resolvedTheme = resolveTheme(theme)

  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = resolvedTheme
  }

  return resolvedTheme
}

export function setTheme(theme) {
  const resolvedTheme = resolveTheme(theme)

  updateSystemState((state) => ({
    ...state,

    layout: {
      ...state.layout,
      theme: resolvedTheme,
    },
  }))

  applyTheme(resolvedTheme)

  return resolvedTheme
}

export function toggleTheme() {
  const nextTheme = getTheme() === 'light' ? 'dark' : 'light'

  return setTheme(nextTheme)
}
