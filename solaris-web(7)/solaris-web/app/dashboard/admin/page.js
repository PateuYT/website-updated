export const dynamic = 'force-dynamic'
import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import AdminClient from './AdminClient'

export default async function AdminPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Check admin role from Discord
  const discordId = user.user_metadata?.sub || user.id
  const adminIds  = (process.env.ADMIN_DISCORD_IDS || '').split(',').map(s => s.trim())
  if (!adminIds.includes(discordId)) redirect('/dashboard')

  // Fetch stats
  const [users, keys, tickets, products] = await Promise.all([
    supabase.from('users').select('id, discord_username, discord_id, created_at'),
    supabase.from('license_keys').select('id, key, status, duration_type, products(name), users(discord_username), activated_at, expires_at').order('created_at', { ascending: false }).limit(50),
    supabase.from('tickets').select('id, subject, status, created_at, users(discord_username)').order('created_at', { ascending: false }),
    supabase.from('products').select('*').order('id'),
  ])

  return (
    <AdminClient
      users={users.data || []}
      keys={keys.data || []}
      tickets={tickets.data || []}
      products={products.data || []}
    />
  )
}
