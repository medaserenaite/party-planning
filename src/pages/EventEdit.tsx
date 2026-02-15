import { useParams, useNavigate, Link } from 'react-router-dom'
import { AdminLayout } from '../components/layout/AdminLayout'
import { EventForm } from '../components/events/EventForm'
import { Card } from '../components/ui/Card'
import { useEvent, useUpdateEvent } from '../hooks/useEvents'
import type { EventFormData } from '../types'

export default function EventEdit() {
  const { eventId } = useParams<{ eventId: string }>()
  const navigate = useNavigate()
  const { data: event, isLoading } = useEvent(eventId)
  const updateEvent = useUpdateEvent()

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-theme-primary border-t-transparent" />
        </div>
      </AdminLayout>
    )
  }

  if (!event) {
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

  function handleSubmit(data: EventFormData) {
    updateEvent.mutate(
      { id: event!.id, data },
      { onSuccess: () => navigate(`/events/${event!.id}`) },
    )
  }

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Edit Event</h1>
        {updateEvent.error && (
          <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/30 p-3 text-sm text-red-400">
            {updateEvent.error.message}
          </div>
        )}
        <Card>
          <EventForm
            initialData={{
              name: event.name,
              description: event.description || '',
              theme: event.theme,
              event_date: event.event_date ? new Date(event.event_date).toISOString().slice(0, 16) : '',
              location: event.location || '',
              max_guests: event.max_guests?.toString() || '',
              status: event.status,
            }}
            onSubmit={handleSubmit}
            loading={updateEvent.isPending}
            submitLabel="Update Event"
          />
        </Card>
      </div>
    </AdminLayout>
  )
}
