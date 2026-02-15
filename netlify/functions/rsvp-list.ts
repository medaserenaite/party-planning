import type { Context } from '@netlify/functions'
import { supabaseAdmin } from './_shared/supabase-admin.js'
import { getAuthUser } from './_shared/auth.js'
import { jsonResponse, errorResponse } from './_shared/response.js'

export default async (req: Request, _context: Context) => {
  if (req.method !== 'GET') return errorResponse('Method not allowed', 405)

  const user = await getAuthUser(req.headers.get('authorization') || undefined)
  if (!user) return errorResponse('Unauthorized', 401)

  const url = new URL(req.url)
  const eventId = url.searchParams.get('eventId')
  if (!eventId) return errorResponse('eventId query parameter required')

  // Verify ownership
  const { data: event } = await supabaseAdmin
    .from('events')
    .select('host_id')
    .eq('id', eventId)
    .single()

  if (!event) return errorResponse('Event not found', 404)
  if (event.host_id !== user.id) return errorResponse('Forbidden', 403)

  const { data, error } = await supabaseAdmin
    .from('guests')
    .select('*')
    .eq('event_id', eventId)
    .order('created_at', { ascending: false })

  if (error) return errorResponse(error.message, 500)

  return jsonResponse(data)
}
