import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: '🎭' },
  { path: '/events/new', label: 'New Event', icon: '✨' },
]

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, signOut } = useAuth()
  const location = useLocation()

  return (
    <div className="min-h-screen bg-theme-bg">
      <header className="border-b border-theme-border bg-theme-surface">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-8">
            <Link to="/dashboard" className="text-xl font-bold text-theme-primary">
              Mystery Party
            </Link>
            <nav className="hidden sm:flex items-center gap-1">
              {navItems.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'bg-theme-primary/10 text-theme-primary'
                      : 'text-theme-text-muted hover:text-theme-text hover:bg-theme-surface'
                  }`}
                >
                  <span className="mr-1.5">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-sm text-theme-text-muted">
              {user?.email}
            </span>
            <button
              onClick={() => signOut()}
              className="rounded-lg px-3 py-1.5 text-sm text-theme-text-muted hover:text-theme-text hover:bg-theme-surface transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {children}
      </main>
    </div>
  )
}
