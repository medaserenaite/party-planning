import { useParams, Link } from 'react-router-dom'
import { AdminLayout } from '../components/layout/AdminLayout'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { RsvpTable } from '../components/rsvp/RsvpTable'
import { useEvent } from '../hooks/useEvents'

const statusVariant = {
  draft: 'warning' as const,
  published: 'success' as const,
  archived: 'default' as const,
}

export default function EventDetail() {
  const { eventId } = useParams<{ eventId: string }>()
  const { data: event, isLoading, error } = useEvent(eventId)

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-theme-primary border-t-transparent" />
        </div>
      </AdminLayout>
    )
  }

  if (error || !event) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <p className="text-red-400">Event not found</p>
          <Link to="/dashboard" className="mt-4 inline-block text-theme-primary hover:underline">
            Back to Dashboard
          </Link>
        </div>
      </AdminLayout>
    )
  }

  const rsvpUrl = `${window.location.origin}/rsvp/${event.slug}`

  return (
    <AdminLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">{event.name}</h1>
            <Badge variant={statusVariant[event.status]}>{event.status}</Badge>
          </div>
          {event.description && (
            <p className="mt-2 text-theme-text-muted">{event.description}</p>
          )}
        </div>
        <Link to={`/events/${event.id}/edit`}>
          <Button variant="secondary">Edit Event</Button>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        <Card>
          <div className="text-sm text-theme-text-muted">Date</div>
          <div className="mt-1 font-medium">
            {event.event_date ? new Date(event.event_date).toLocaleString() : 'Not set'}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-theme-text-muted">Location</div>
          <div className="mt-1 font-medium">{event.location || 'Not set'}</div>
        </Card>
        <Card>
          <div className="text-sm text-theme-text-muted">Theme</div>
          <div className="mt-1 font-medium capitalize">{event.theme}</div>
        </Card>
      </div>

      {event.status === 'published' && (
        <Card className="mb-8">
          <div className="text-sm text-theme-text-muted mb-2">RSVP Link</div>
          <div className="flex items-center gap-3">
            <code className="flex-1 rounded bg-theme-bg px-3 py-2 text-sm text-theme-accent break-all">
              {rsvpUrl}
            </code>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigator.clipboard.writeText(rsvpUrl)}
            >
              Copy
            </Button>
          </div>
        </Card>
      )}

      <Card>
        <h2 className="text-lg font-semibold mb-4">Guest List</h2>
        <RsvpTable eventId={event.id} />
      </Card>
    </AdminLayout>
  )
}
