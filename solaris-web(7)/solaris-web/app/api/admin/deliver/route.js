export const dynamic = 'force-dynamic'
import { createClient } from '@/lib/supabase-server'
import { NextResponse } from 'next/server'
import crypto from 'crypto'

function generateKeyString() {
  const seg = () => crypto.randomBytes(2).toString('hex').toUpperCase()
  return `${seg()}-${seg()}-${seg()}-${seg()}`
}

export async function POST(req) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const discordId = user?.user_metadata?.sub || user?.id
  const adminIds  = (process.env.ADMIN_DISCORD_IDS || '').split(',').map(s => s.trim())
  if (!user || !adminIds.includes(discordId))
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { userId, product, duration, note } = await req.json()
  if (!userId || !product || !duration)
    return NextResponse.json({ error: 'userId, product, duration required' }, { status: 400 })

  // Generate key
  let key, unique = false
  while (!unique) {
    key = generateKeyString()
    const { data } = await supabase.from('license_keys').select('id').eq('key', key).single()
    if (!data) unique = true
  }

  // Find/create user
  const { data: targetUser } = await supabase
    .from('users').select('id').eq('discord_id', userId).single()
  if (!targetUser) return NextResponse.json({ error: 'User not found' }, { status: 404 })

  const now = new Date()
  let expiresAt = null
  if (duration === '7day')  expiresAt = new Date(now.getTime() + 7  * 86400000)
  if (duration === '31day') expiresAt = new Date(now.getTime() + 31 * 86400000)

  const { error } = await supabase.from('license_keys').insert({
    key, product_id: parseInt(product), user_id: targetUser.id,
    duration_type: duration, status: 'active',
    activated_at: now.toISOString(),
    expires_at: expiresAt?.toISOString() || null,
    notes: note || 'Admin delivery'
  })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  // Tell bot to DM the user
  try {
    await fetch(`${process.env.BOT_API_URL}/internal/dm`, {
      method: 'POST',
      headers: { 'Content-Type':'application/json', Authorization:`Bearer ${process.env.BOT_API_SECRET}` },
      body: JSON.stringify({ discord_id: userId, key, product, duration })
    })
  } catch {/* bot offline — key still saved */}

  return NextResponse.json({ success: true, key })
}
