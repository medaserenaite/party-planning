import { useRsvpList } from '../../hooks/useRsvp'
import { Badge } from '../ui/Badge'

const rsvpVariant = {
  pending: 'warning' as const,
  yes: 'success' as const,
  no: 'danger' as const,
  maybe: 'info' as const,
}

export function RsvpTable({ eventId }: { eventId: string }) {
  const { data: guests, isLoading, error } = useRsvpList(eventId)

  if (isLoading) {
    return <div className="py-4 text-center text-theme-text-muted">Loading RSVPs...</div>
  }

  if (error) {
    return <div className="text-red-400 text-sm">Failed to load RSVPs</div>
  }

  if (!guests?.length) {
    return <div className="py-8 text-center text-theme-text-muted">No RSVPs yet. Share the RSVP link to invite guests!</div>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-theme-border text-left text-theme-text-muted">
            <th className="pb-3 font-medium">Name</th>
            <th className="pb-3 font-medium">Email</th>
            <th className="pb-3 font-medium">Status</th>
            <th className="pb-3 font-medium">Notes</th>
          </tr>
        </thead>
        <tbody>
          {guests.map(guest => (
            <tr key={guest.id} className="border-b border-theme-border/50">
              <td className="py-3">{guest.name}</td>
              <td className="py-3 text-theme-text-muted">{guest.email}</td>
              <td className="py-3">
                <Badge variant={rsvpVariant[guest.rsvp_status]}>{guest.rsvp_status}</Badge>
              </td>
              <td className="py-3 text-theme-text-muted">{guest.dietary_notes || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
