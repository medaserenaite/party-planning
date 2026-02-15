import type { RsvpStatus } from '../../types'

const messages: Record<RsvpStatus, { emoji: string; title: string; subtitle: string }> = {
  yes: {
    emoji: '🎉',
    title: 'You\'re in!',
    subtitle: 'Get ready for an unforgettable mystery night. Keep an eye on your email for details.',
  },
  maybe: {
    emoji: '🤔',
    title: 'Noted!',
    subtitle: 'We hope you can make it! You can update your RSVP anytime using this same link.',
  },
  no: {
    emoji: '😢',
    title: 'We\'ll miss you!',
    subtitle: 'Changed your mind? You can update your RSVP anytime using this same link.',
  },
  pending: {
    emoji: '📬',
    title: 'RSVP Received',
    subtitle: 'Your response has been recorded.',
  },
}

export function RsvpConfirmation({ rsvpStatus }: { rsvpStatus: RsvpStatus }) {
  const msg = messages[rsvpStatus]

  return (
    <div className="text-center py-8">
      <div className="text-6xl mb-4">{msg.emoji}</div>
      <h3 className="text-2xl font-bold">{msg.title}</h3>
      <p className="mt-3 text-theme-text-muted max-w-sm mx-auto">{msg.subtitle}</p>
    </div>
  )
}
