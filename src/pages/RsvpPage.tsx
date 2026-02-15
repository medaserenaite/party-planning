import { useParams } from 'react-router-dom'
import { useEventBySlug } from '../hooks/useEvents'
import { ThemeProvider } from '../context/ThemeContext'
import { GuestLayout } from '../components/layout/GuestLayout'
import { RsvpForm } from '../components/rsvp/RsvpForm'
import { Card } from '../components/ui/Card'

export default function RsvpPage() {
  const { slug } = useParams<{ slug: string }>()
  const { data: event, isLoading, error } = useEventBySlug(slug)

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-theme-primary border-t-transparent" />
      </div>
    )
  }

  if (error || !event) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <h1 className="text-4xl font-bold text-theme-primary">Event Not Found</h1>
        <p className="mt-4 text-theme-text-muted">This RSVP link may be invalid or the event is no longer available.</p>
      </div>
    )
  }

  return (
    <ThemeProvider theme={event.theme} customConfig={event.custom_theme_config}>
      <GuestLayout>
        <div className="mx-auto max-w-lg px-4 py-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold">{event.name}</h1>
            {event.description && (
              <p className="mt-4 text-theme-text-muted text-lg">{event.description}</p>
            )}
            <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-theme-text-muted">
              {event.event_date && (
                <div>
                  <span className="block text-xs uppercase tracking-wider">When</span>
                  <span className="font-medium text-theme-text">
                    {new Date(event.event_date).toLocaleDateString(undefined, {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              )}
              {event.location && (
                <div>
                  <span className="block text-xs uppercase tracking-wider">Where</span>
                  <span className="font-medium text-theme-text">{event.location}</span>
                </div>
              )}
            </div>
          </div>
          <Card>
            <h2 className="text-xl font-semibold mb-4 text-center">RSVP</h2>
            <RsvpForm slug={event.slug} />
          </Card>
        </div>
      </GuestLayout>
    </ThemeProvider>
  )
}
