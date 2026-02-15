import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="text-6xl font-bold text-theme-primary">404</h1>
      <p className="mt-4 text-xl text-theme-text-muted">The mystery deepens... this page doesn't exist.</p>
      <Link to="/" className="mt-8">
        <Button>Return Home</Button>
      </Link>
    </div>
  )
}
