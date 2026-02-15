import type { Context } from '@netlify/functions'
import { supabaseAdmin } from './_shared/supabase-admin.js'
import { getAuthUser } from './_shared/auth.js'
import { jsonResponse, errorResponse } from './_shared/response.js'

export default async (req: Request, _context: Context) => {
  if (req.method !== 'GET') return errorResponse('Method not allowed', 405)

  const user = await getAuthUser(req.headers.get('authorization') || undefined)
  if (!user) return errorResponse('Unauthorized', 401)

  const { data, error } = await supabaseAdmin
    .from('events')
    .select('*')
    .eq('host_id', user.id)
    .order('created_at', { ascending: false })

  if (error) return errorResponse(error.message, 500)

  return jsonResponse(data)
}
