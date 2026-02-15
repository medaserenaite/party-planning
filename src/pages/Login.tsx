import { Link, Navigate } from 'react-router-dom'
import { LoginForm } from '../components/auth/LoginForm'
import { useAuth } from '../context/AuthContext'
import { Card } from '../components/ui/Card'

export default function Login() {
  const { user, loading } = useAuth()

  if (loading) return null
  if (user) return <Navigate to="/dashboard" replace />

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-theme-primary">Murder Mystery Party</h1>
          <p className="mt-2 text-theme-text-muted">Sign in to manage your events</p>
        </div>
        <Card>
          <LoginForm />
          <p className="mt-4 text-center text-sm text-theme-text-muted">
            Don't have an account?{' '}
            <Link to="/signup" className="text-theme-primary hover:underline">
              Sign up
            </Link>
          </p>
        </Card>
      </div>
    </div>
  )
}
