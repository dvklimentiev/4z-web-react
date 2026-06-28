export function isEditableTarget(target) {
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    target?.isContentEditable
  )
}

export function isCtrlHotkey(event, code) {
  return event.ctrlKey && !event.altKey && !event.metaKey && event.code === code
}

export function formatHotkey(code) {
  if (!code) return 'Ctrl + ?'

  if (code.startsWith('Key')) return `Ctrl + ${code.slice(3)}`
  if (code.startsWith('Digit')) return `Ctrl + ${code.slice(5)}`
  if (code === 'ArrowUp') return 'Ctrl + ↑'
  if (code === 'ArrowDown') return 'Ctrl + ↓'
  if (code === 'ArrowLeft') return 'Ctrl + ←'
  if (code === 'ArrowRight') return 'Ctrl + →'

  return `Ctrl + ${code}`
}
