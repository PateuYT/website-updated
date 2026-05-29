export const dynamic = 'force-dynamic'
import { createClient } from '@/lib/supabase-server'
import { NextResponse } from 'next/server'

export async function GET(req, { params }) {
  const supabase = await createClient()
  const { searchParams } = new URL(req.url)
  const key  = params.key?.toUpperCase()
  const hwid = searchParams.get('hwid')

  const { data: keyData } = await supabase
    .from('license_keys').select('*, products(name), users(discord_username)').eq('key', key).single()

  if (!keyData)                     return NextResponse.json({ valid:false, reason:'Key not found'     }, { status:404 })
  if (keyData.status === 'banned')  return NextResponse.json({ valid:false, reason:'Key revoked'       }, { status:403 })
  if (keyData.status === 'unused')  return NextResponse.json({ valid:false, reason:'Key not activated' }, { status:403 })
  if (keyData.expires_at && new Date(keyData.expires_at) < new Date()) {
    await supabase.from('license_keys').update({ status:'expired' }).eq('id', keyData.id)
    return NextResponse.json({ valid:false, reason:'Key expired' }, { status:403 })
  }
  if (hwid && keyData.hwid && keyData.hwid !== hwid)
    return NextResponse.json({ valid:false, reason:'HWID mismatch' }, { status:403 })
  if (hwid && !keyData.hwid)
    await supabase.from('license_keys').update({ hwid }).eq('id', keyData.id)

  return NextResponse.json({ valid:true, product:keyData.products?.name, duration:keyData.duration_type, expires_at:keyData.expires_at, user:keyData.users?.discord_username })
}
