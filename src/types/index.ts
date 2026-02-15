export type ThemeName = 'pirate' | 'valentine' | 'noir' | 'masquerade' | 'custom'

export type EventStatus = 'draft' | 'published' | 'archived'

export type RsvpStatus = 'pending' | 'yes' | 'no' | 'maybe'

export interface Profile {
  id: string
  display_name: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface Event {
  id: string
  host_id: string
  name: string
  slug: string
  description: string | null
  theme: ThemeName
  custom_theme_config: ThemeConfig | null
  event_date: string | null
  location: string | null
  max_guests: number | null
  status: EventStatus
  created_at: string
  updated_at: string
}

export interface Guest {
  id: string
  event_id: string
  name: string
  email: string
  phone: string | null
  rsvp_status: RsvpStatus
  dietary_notes: string | null
  created_at: string
  updated_at: string
}

export interface ThemeConfig {
  bg: string
  surface: string
  primary: string
  primaryHover: string
  secondary: string
  accent: string
  text: string
  textMuted: string
  border: string
  fontFamily?: string
  backgroundImage?: string
}

export interface EventFormData {
  name: string
  description: string
  theme: ThemeName
  custom_theme_config?: ThemeConfig
  event_date: string
  location: string
  max_guests: number | string
  status: EventStatus
}

export interface RsvpFormData {
  name: string
  email: string
  phone?: string
  rsvp_status: RsvpStatus
  dietary_notes?: string
}
