import { Link } from 'react-router-dom'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import type { Event } from '../../types'

const statusVariant = {
  draft: 'warning' as const,
  published: 'success' as const,
  archived: 'default' as const,
}

const themeEmoji: Record<string, string> = {
  pirate: '🏴‍☠️',
  valentine: '💘',
  noir: '🔍',
  masquerade: '🎭',
  custom: '✨',
}

export function EventCard({ event }: { event: Event }) {
  return (
    <Link to={`/events/${event.id}`}>
      <Card variant="interactive">
        <div className="flex items-start justify-between">
          <div className="text-2xl">{themeEmoji[event.theme] || '🎭'}</div>
          <Badge variant={statusVariant[event.status]}>{event.status}</Badge>
        </div>
        <h3 className="mt-3 text-lg font-semibold">{event.name}</h3>
        {event.description && (
          <p className="mt-1 text-sm text-theme-text-muted line-clamp-2">{event.description}</p>
        )}
        <div className="mt-4 flex items-center gap-4 text-xs text-theme-text-muted">
          {event.event_date && (
            <span>{new Date(event.event_date).toLocaleDateString()}</span>
          )}
          {event.location && <span>{event.location}</span>}
        </div>
      </Card>
    </Link>
  )
}
