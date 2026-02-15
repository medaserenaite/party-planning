import { useState, type FormEvent } from 'react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Textarea } from '../ui/Textarea'
import { Select } from '../ui/Select'
import type { EventFormData, ThemeName, EventStatus } from '../../types'

const themeOptions = [
  { value: 'noir', label: '🔍 Film Noir' },
  { value: 'pirate', label: '🏴‍☠️ Pirate' },
  { value: 'valentine', label: '💘 Valentine' },
  { value: 'masquerade', label: '🎭 Masquerade' },
  { value: 'custom', label: '✨ Custom' },
]

const statusOptions = [
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
]

interface EventFormProps {
  initialData?: Partial<EventFormData>
  onSubmit: (data: EventFormData) => void
  loading?: boolean
  submitLabel?: string
}

export function EventForm({ initialData, onSubmit, loading, submitLabel = 'Create Event' }: EventFormProps) {
  const [name, setName] = useState(initialData?.name || '')
  const [description, setDescription] = useState(initialData?.description || '')
  const [theme, setTheme] = useState<ThemeName>(initialData?.theme || 'noir')
  const [eventDate, setEventDate] = useState(initialData?.event_date || '')
  const [location, setLocation] = useState(initialData?.location || '')
  const [maxGuests, setMaxGuests] = useState(initialData?.max_guests?.toString() || '')
  const [status, setStatus] = useState<EventStatus>(initialData?.status || 'draft')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    onSubmit({
      name,
      description,
      theme,
      event_date: eventDate,
      location,
      max_guests: maxGuests ? parseInt(maxGuests, 10) : '',
      status,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Event Name"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="The Pirate's Last Voyage"
        required
      />
      <Textarea
        label="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
        placeholder="A dark and stormy night aboard the Queen Anne's Revenge..."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Theme"
          value={theme}
          onChange={e => setTheme(e.target.value as ThemeName)}
          options={themeOptions}
        />
        <Select
          label="Status"
          value={status}
          onChange={e => setStatus(e.target.value as EventStatus)}
          options={statusOptions}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Event Date"
          type="datetime-local"
          value={eventDate}
          onChange={e => setEventDate(e.target.value)}
        />
        <Input
          label="Location"
          value={location}
          onChange={e => setLocation(e.target.value)}
          placeholder="The Grand Ballroom"
        />
      </div>
      <Input
        label="Max Guests"
        type="number"
        min={1}
        value={maxGuests}
        onChange={e => setMaxGuests(e.target.value)}
        placeholder="20"
      />
      <Button type="submit" loading={loading} className="w-full">
        {submitLabel}
      </Button>
    </form>
  )
}
