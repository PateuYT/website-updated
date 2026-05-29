export const dynamic = 'force-dynamic'
import { createClient } from '@/lib/supabase-server'
import { NextResponse } from 'next/server'
import crypto from 'crypto'

function generateKeyString() {
  const seg = () => crypto.randomBytes(2).toString('hex').toUpperCase()
  return `${seg()}-${seg()}-${seg()}-${seg()}`
}

async function isAdmin(supabase, user) {
  const discordId = user.user_metadata?.sub || user.id
  const adminIds  = (process.env.ADMIN_DISCORD_IDS || '').split(',').map(s => s.trim())
  return adminIds.includes(discordId)
}

export async function POST(req) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user || !await isAdmin(supabase, user))
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { product, duration, amount = 1, note } = await req.json()
  if (!product || !duration)
    return NextResponse.json({ error: 'product and duration required' }, { status: 400 })

  const keys = []
  for (let i = 0; i < Math.min(amount, 50); i++) {
    let key, unique = false
    while (!unique) {
      key = generateKeyString()
      const { data } = await supabase.from('license_keys').select('id').eq('key', key).single()
      if (!data) unique = true
    }
    keys.push({ key, product_id: parseInt(product), duration_type: duration, status: 'unused', notes: note || null })
  }

  const { data, error } = await supabase.from('license_keys').insert(keys).select('key')
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ keys: data.map(k => k.key) })
}
