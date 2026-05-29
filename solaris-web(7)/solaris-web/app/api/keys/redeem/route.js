export const dynamic = 'force-dynamic'
import { createClient } from '@/lib/supabase-server'
import { NextResponse } from 'next/server'

export async function POST(req) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { key } = await req.json()
  if (!key) return NextResponse.json({ error: 'key is required' }, { status: 400 })

  const keyStr    = key.toUpperCase().trim()
  const discordId = user.user_metadata?.sub || user.id
  const username  = user.user_metadata?.username || user.user_metadata?.full_name || user.email

  const { data: keyData } = await supabase
    .from('license_keys').select('*, products(name)').eq('key', keyStr).single()

  if (!keyData)                      return NextResponse.json({ error: 'Key not found.'           }, { status: 404 })
  if (keyData.status === 'banned')   return NextResponse.json({ error: 'Key has been revoked.'    }, { status: 403 })
  if (keyData.status === 'active')   return NextResponse.json({ error: 'Key already activated.'   }, { status: 409 })
  if (keyData.status === 'expired')  return NextResponse.json({ error: 'Key has expired.'         }, { status: 410 })
  if (keyData.status !== 'unused')   return NextResponse.json({ error: 'Invalid key.'             }, { status: 400 })

  const { data: dbUser } = await supabase
    .from('users')
    .upsert({ discord_id: discordId, discord_username: username }, { onConflict: 'discord_id' })
    .select('id').single()

  const now = new Date()
  let expiresAt = null
  if (keyData.duration_type === '7day')  expiresAt = new Date(now.getTime() + 7  * 86400000)
  if (keyData.duration_type === '31day') expiresAt = new Date(now.getTime() + 31 * 86400000)

  await supabase.from('license_keys').update({
    status: 'active', user_id: dbUser.id,
    activated_at: now.toISOString(),
    expires_at: expiresAt?.toISOString() || null,
  }).eq('id', keyData.id)

  return NextResponse.json({ success: true, product: keyData.products?.name, durationType: keyData.duration_type, expiresAt })
}
