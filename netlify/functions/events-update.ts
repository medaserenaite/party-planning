import type { Context } from '@netlify/functions'
import { supabaseAdmin } from './_shared/supabase-admin.js'
import { getAuthUser } from './_shared/auth.js'
import { jsonResponse, errorResponse } from './_shared/response.js'

export default async (req: Request, _context: Context) => {
  if (req.method !== 'PUT') return errorResponse('Method not allowed', 405)

  const user = await getAuthUser(req.headers.get('authorization') || undefined)
  if (!user) return errorResponse('Unauthorized', 401)

  const url = new URL(req.url)
  const id = url.searchParams.get('id')
  if (!id) return errorResponse('id query parameter required')

  // Verify ownership
  const { data: existing } = await supabaseAdmin
    .from('events')
    .select('host_id')
    .eq('id', id)
    .single()

  if (!existing) return errorResponse('Event not found', 404)
  if (existing.host_id !== user.id) return errorResponse('Forbidden', 403)

  const body = await req.json() as Record<string, unknown>
  const updateFields: Record<string, unknown> = {}

  const allowedKeys = ['name', 'description', 'theme', 'custom_theme_config', 'event_date', 'location', 'max_guests', 'status']
  for (const key of allowedKeys) {
    if (key in body) {
      updateFields[key] = body[key] === '' ? null : body[key]
    }
  }

  if (updateFields.max_guests && typeof updateFields.max_guests === 'string') {
    updateFields.max_guests = parseInt(updateFields.max_guests as string, 10)
  }

  const { data, error } = await supabaseAdmin
    .from('events')
    .update(updateFields)
    .eq('id', id)
    .select()
    .single()

  if (error) return errorResponse(error.message, 500)

  return jsonResponse(data)
}
