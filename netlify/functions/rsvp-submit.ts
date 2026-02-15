import type { Context } from '@netlify/functions'
import { supabaseAdmin } from './_shared/supabase-admin.js'
import { jsonResponse, errorResponse } from './_shared/response.js'

export default async (req: Request, _context: Context) => {
  if (req.method !== 'POST') return errorResponse('Method not allowed', 405)

  const body = await req.json() as Record<string, string>
  const { slug, name, email, phone, rsvp_status, dietary_notes } = body

  if (!slug) return errorResponse('Event slug is required')
  if (!name?.trim()) return errorResponse('Name is required')
  if (!email?.trim()) return errorResponse('Email is required')
  if (!rsvp_status) return errorResponse('RSVP status is required')

  // Look up event by slug
  const { data: event, error: eventError } = await supabaseAdmin
    .from('events')
    .select('id, max_guests, status')
    .eq('slug', slug)
    .eq('status', 'published')
    .single()

  if (eventError || !event) return errorResponse('Event not found or not accepting RSVPs', 404)

  // Check max guests
  if (event.max_guests) {
    const { count } = await supabaseAdmin
      .from('guests')
      .select('*', { count: 'exact', head: true })
      .eq('event_id', event.id)
      .eq('rsvp_status', 'yes')

    if (count !== null && count >= event.max_guests && rsvp_status === 'yes') {
      return errorResponse('This event has reached its guest limit')
    }
  }

  // Upsert guest (allows updating RSVP)
  const { data, error } = await supabaseAdmin
    .from('guests')
    .upsert(
      {
        event_id: event.id,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone || null,
        rsvp_status,
        dietary_notes: dietary_notes || null,
      },
      { onConflict: 'event_id,email' },
    )
    .select()
    .single()

  if (error) return errorResponse(error.message, 500)

  return jsonResponse(data, 201)
}
