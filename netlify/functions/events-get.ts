import type { Context } from '@netlify/functions'
import { supabaseAdmin } from './_shared/supabase-admin.js'
import { jsonResponse, errorResponse } from './_shared/response.js'

export default async (req: Request, _context: Context) => {
  if (req.method !== 'GET') return errorResponse('Method not allowed', 405)

  const url = new URL(req.url)
  const id = url.searchParams.get('id')
  const slug = url.searchParams.get('slug')

  if (!id && !slug) return errorResponse('id or slug query parameter required')

  let query = supabaseAdmin.from('events').select('*')

  if (slug) {
    query = query.eq('slug', slug).eq('status', 'published')
  } else {
    query = query.eq('id', id!)
  }

  const { data, error } = await query.single()

  if (error) {
    if (error.code === 'PGRST116') return errorResponse('Event not found', 404)
    return errorResponse(error.message, 500)
  }

  return jsonResponse(data)
}
