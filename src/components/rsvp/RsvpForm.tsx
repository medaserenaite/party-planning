import { useState, type FormEvent } from 'react'
import { useSubmitRsvp } from '../../hooks/useRsvp'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Textarea } from '../ui/Textarea'
import { RsvpConfirmation } from './RsvpConfirmation'
import type { RsvpStatus } from '../../types'

const rsvpOptions: { value: RsvpStatus; label: string; emoji: string }[] = [
  { value: 'yes', label: 'Attending', emoji: '🎉' },
  { value: 'maybe', label: 'Maybe', emoji: '🤔' },
  { value: 'no', label: "Can't make it", emoji: '😢' },
]

export function RsvpForm({ slug }: { slug: string }) {
  const submitRsvp = useSubmitRsvp()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [rsvpStatus, setRsvpStatus] = useState<RsvpStatus>('yes')
  const [dietaryNotes, setDietaryNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return <RsvpConfirmation rsvpStatus={rsvpStatus} />
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    submitRsvp.mutate(
      {
        slug,
        data: {
          name,
          email,
          rsvp_status: rsvpStatus,
          phone: phone || undefined,
          dietary_notes: dietaryNotes || undefined,
        },
      },
      { onSuccess: () => setSubmitted(true) },
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {submitRsvp.error && (
        <div className="rounded-lg bg-red-500/10 border border-red-500/30 p-3 text-sm text-red-400">
          {submitRsvp.error.message}
        </div>
      )}

      <div className="flex gap-2 justify-center">
        {rsvpOptions.map(opt => (
          <button
            key={opt.value}
            type="button"
            onClick={() => setRsvpStatus(opt.value)}
            className={`flex-1 rounded-lg border p-3 text-center transition-all ${
              rsvpStatus === opt.value
                ? 'border-theme-primary bg-theme-primary/10 text-theme-primary'
                : 'border-theme-border text-theme-text-muted hover:border-theme-primary/50'
            }`}
          >
            <div className="text-xl">{opt.emoji}</div>
            <div className="mt-1 text-sm font-medium">{opt.label}</div>
          </button>
        ))}
      </div>

      <Input
        label="Your Name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />
      <Input
        label="Phone (optional)"
        type="tel"
        value={phone}
        onChange={e => setPhone(e.target.value)}
      />
      <Textarea
        label="Dietary Notes (optional)"
        value={dietaryNotes}
        onChange={e => setDietaryNotes(e.target.value)}
        placeholder="Any allergies or dietary requirements?"
        rows={2}
      />
      <Button type="submit" loading={submitRsvp.isPending} className="w-full">
        Submit RSVP
      </Button>
    </form>
  )
}
