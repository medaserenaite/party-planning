import { Link } from 'react-router-dom'
import { useEvents } from '../../hooks/useEvents'
import { EventCard } from './EventCard'
import { Button } from '../ui/Button'

export function EventList() {
  const { data: events, isLoading, error } = useEvents()

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-theme-primary border-t-transparent" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-lg bg-red-500/10 border border-red-500/30 p-4 text-red-400">
        Failed to load events: {error.message}
      </div>
    )
  }

  if (!events?.length) {
    return (
      <div className="text-center py-16">
        <div className="text-5xl mb-4">🎭</div>
        <h3 className="text-lg font-medium">No events yet</h3>
        <p className="mt-2 text-theme-text-muted">Create your first murder mystery party!</p>
        <Link to="/events/new" className="mt-6 inline-block">
          <Button>Create Event</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {events.map(event => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  )
}
