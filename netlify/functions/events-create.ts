import type { Context } from '@netlify/functions'
import { supabaseAdmin } from './_shared/supabase-admin.js'
import { getAuthUser } from './_shared/auth.js'
import { jsonResponse, errorResponse } from './_shared/response.js'

function generateSlug(name: string): string {
  const kebab = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40)
  const random = Math.random().toString(36).slice(2, 8)
  return `${kebab}-${random}`
}

export default async (req: Request, _context: Context) => {
  if (req.method !== 'POST') return errorResponse('Method not allowed', 405)

  const user = await getAuthUser(req.headers.get('authorization') || undefined)
  if (!user) return errorResponse('Unauthorized', 401)

  const body = await req.json() as Record<string, unknown>
  const { name, description, theme, custom_theme_config, event_date, location, max_guests, status } = body as Record<string, string>

  if (!name?.trim()) return errorResponse('Event name is required')

  const slug = generateSlug(name)

  const { data, error } = await supabaseAdmin
    .from('events')
    .insert({
      host_id: user.id,
      name: name.trim(),
      slug,
      description: description || null,
      theme: theme || 'noir',
      custom_theme_config: custom_theme_config || null,
      event_date: event_date || null,
      location: location || null,
      max_guests: max_guests ? parseInt(max_guests, 10) : null,
      status: status || 'draft',
    })
    .select()
    .single()

  if (error) return errorResponse(error.message, 500)

  return jsonResponse(data, 201)
}
