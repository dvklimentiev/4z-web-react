export default function Topbar() {
  function toggleTheme() {
    const root = document.documentElement
    const currentTheme = root.dataset.theme || 'light'
    const nextTheme = currentTheme === 'light' ? 'dark' : 'light'

    root.dataset.theme = nextTheme
  }

  return (
    <header className="flex h-14 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)] px-6">
      <div className="font-medium">Панель управления</div>

      <button
        type="button"
        onClick={toggleTheme}
        className="rounded border border-[var(--color-border)] px-3 py-1.5 text-sm text-[var(--color-text)] hover:bg-[var(--color-surface-muted)]"
      >
        Тема
      </button>
    </header>
  )
}
