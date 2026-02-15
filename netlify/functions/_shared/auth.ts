import { supabaseAdmin } from './supabase-admin.js'

export async function getAuthUser(authHeader: string | undefined) {
  if (!authHeader?.startsWith('Bearer ')) return null

  const token = authHeader.slice(7)
  const { data: { user }, error } = await supabaseAdmin.auth.getUser(token)

  if (error || !user) return null
  return user
}
