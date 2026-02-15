import { useNavigate } from 'react-router-dom'
import { AdminLayout } from '../components/layout/AdminLayout'
import { EventForm } from '../components/events/EventForm'
import { Card } from '../components/ui/Card'
import { useCreateEvent } from '../hooks/useEvents'
import type { EventFormData } from '../types'

export default function EventCreate() {
  const navigate = useNavigate()
  const createEvent = useCreateEvent()

  function handleSubmit(data: EventFormData) {
    createEvent.mutate(data, {
      onSuccess: (event) => navigate(`/events/${event.id}`),
    })
  }

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Create New Event</h1>
        {createEvent.error && (
          <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/30 p-3 text-sm text-red-400">
            {createEvent.error.message}
          </div>
        )}
        <Card>
          <EventForm onSubmit={handleSubmit} loading={createEvent.isPending} />
        </Card>
      </div>
    </AdminLayout>
  )
}
