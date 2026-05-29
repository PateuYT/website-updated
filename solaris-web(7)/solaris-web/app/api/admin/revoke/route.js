export const dynamic = 'force-dynamic'
import { createClient } from '@/lib/supabase-server'
import { NextResponse } from 'next/server'

export async function POST(req) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const discordId = user?.user_metadata?.sub || user?.id
  const adminIds  = (process.env.ADMIN_DISCORD_IDS || '').split(',').map(s => s.trim())
  if (!user || !adminIds.includes(discordId))
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { keyId } = await req.json()
  const { error } = await supabase.from('license_keys').update({ status: 'banned' }).eq('id', keyId)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ success: true })
}
