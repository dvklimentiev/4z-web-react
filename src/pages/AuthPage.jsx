import LoginForm from '../features/auth/ui/LoginForm'

export default function AuthPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--color-bg)] px-4 text-[var(--color-text)]">
      <LoginForm />
    </main>
  )
}
