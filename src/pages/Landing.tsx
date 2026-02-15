import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Button } from '../components/ui/Button'

export default function Landing() {
  const { user, loading } = useAuth()

  if (loading) return null
  if (user) return <Navigate to="/dashboard" replace />

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-theme-border bg-theme-surface/50">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <span className="text-xl font-bold text-theme-primary">Mystery Party</span>
          <div className="flex gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link to="/signup">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center px-4 text-center">
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          Host Unforgettable
          <span className="block text-theme-primary">Murder Mysteries</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-theme-text-muted">
          Create immersive murder mystery party events with themed invitations,
          character assignments, and clue management. Your guests will never forget the night.
        </p>
        <div className="mt-10 flex gap-4">
          <Link to="/signup">
            <Button size="lg">Start Planning</Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary" size="lg">Sign In</Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
