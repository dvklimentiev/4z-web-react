import { Link, useLocation } from 'react-router-dom'

export default function NotFoundPage() {
  const { pathname } = useLocation()
  const homePath =
    pathname === '/admin' || pathname.startsWith('/admin/') ? '/admin' : '/'

  return (
    <div className="grid min-h-screen place-items-center bg-[var(--color-bg)] px-6 text-[var(--color-text)]">
      <section className="max-w-md text-center">
        <p className="text-7xl font-bold">404</p>

        <h1 className="mt-4 text-2xl font-semibold">Страница не найдена</h1>

        <p className="mt-3 opacity-70">
          Проверьте адрес или вернитесь на главную страницу.
        </p>

        <Link
          to={homePath}
          replace
          className="mt-6 inline-block rounded-lg border px-5 py-3 hover:opacity-80"
        >
          На главную
        </Link>
      </section>
    </div>
  )
}
