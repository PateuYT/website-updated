export const dynamic = 'force-dynamic'
import { createClient } from '@/lib/supabase-server'
import TicketsClient from './TicketsClient'

export default async function TicketsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const discordId = user.user_metadata?.sub || user.id

  const { data: dbUser } = await supabase
    .from('users').select('id').eq('discord_id', discordId).single()

  let tickets = []
  if (dbUser) {
    const { data } = await supabase
      .from('tickets')
      .select('*, ticket_messages(id)')
      .eq('user_id', dbUser.id)
      .order('created_at', { ascending: false })
    tickets = data || []
  }

  const username = user.user_metadata?.username || user.user_metadata?.full_name || user.email?.split('@')[0]

  return <TicketsClient tickets={tickets} userId={dbUser?.id} username={username} />
}
