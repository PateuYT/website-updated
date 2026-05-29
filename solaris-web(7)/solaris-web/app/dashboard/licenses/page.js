export const dynamic = 'force-dynamic'
import { createClient } from '@/lib/supabase-server'
import Link from 'next/link'
import { Tag } from '@/components/Card'

export default async function LicensesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const discordId = user.user_metadata?.sub || user.id

  const { data: dbUser } = await supabase.from('users').select('id').eq('discord_id', discordId).single()
  let licenses = []
  if (dbUser) {
    await supabase.from('license_keys').update({ status:'expired' })
      .eq('user_id', dbUser.id).eq('status','active').lt('expires_at', new Date().toISOString())
    const { data } = await supabase.from('license_keys')
      .select('*, products(name)').eq('user_id', dbUser.id)
      .order('activated_at', { ascending:false })
    licenses = data || []
  }

  const active  = licenses.filter(l => l.status === 'active')
  const expired = licenses.filter(l => l.status === 'expired')

  return (
    <div className="animate-fade-up">
      <div style={{ display:'flex', gap:'8px', marginBottom:'18px' }}>
        {[['active','Active',active.length],['expired','Expired',expired.length],['default','Total',licenses.length]].map(([t,l,c]) => (
          <span key={l} style={{ display:'flex', alignItems:'center', gap:'6px', padding:'5px 12px', borderRadius:'8px', background:'var(--s1)', border:'1px solid var(--b1)', fontSize:'11px', fontFamily:'JetBrains Mono,monospace' }}>
            <Tag type={t}>{c} {l}</Tag>
          </span>
        ))}
      </div>

      {active.length > 0 && <>
        <SectionTitle>Active Subscriptions</SectionTitle>
        <div style={{ display:'flex', flexDirection:'column', gap:'6px', marginBottom:'20px' }}>
          {active.map(l => <LicRow key={l.id} l={l} />)}
        </div>
      </>}

      {active.length === 0 && (
        <div style={{ background:'var(--s1)', border:'1px solid var(--b1)', borderRadius:'12px', padding:'40px', textAlign:'center', marginBottom:'20px' }}>
          <i className="ti ti-key" style={{ fontSize:'32px', color:'var(--mu)', display:'block', marginBottom:'10px' }} />
          <div style={{ fontSize:'14px', fontWeight:700, marginBottom:'6px' }}>No active subscriptions</div>
          <p style={{ fontSize:'12px', color:'var(--mu2)', fontFamily:'JetBrains Mono,monospace', marginBottom:'14px' }}>
            Purchase a plan to get access to our tools.
          </p>
          <Link href="/dashboard/products" style={{ display:'inline-flex', alignItems:'center', gap:'6px', padding:'8px 16px', borderRadius:'8px', background:'var(--p)', color:'white', fontSize:'12px', fontWeight:600, textDecoration:'none' }}>
            <i className="ti ti-shopping-bag" /> Browse Shop
          </Link>
        </div>
      )}

      {expired.length > 0 && <>
        <SectionTitle>Subscription History</SectionTitle>
        <div style={{ display:'flex', flexDirection:'column', gap:'6px' }}>
          {expired.map(l => <LicRow key={l.id} l={l} />)}
        </div>
      </>}

      {expired.length === 0 && active.length > 0 && (
        <div style={{ background:'var(--s1)', border:'1px solid var(--b1)', borderRadius:'12px', padding:'24px', textAlign:'center' }}>
          <div style={{ fontSize:'12px', color:'var(--mu)', fontFamily:'JetBrains Mono,monospace' }}>No subscription history yet.</div>
        </div>
      )}
    </div>
  )
}

function SectionTitle({ children }) {
  return <div style={{ fontSize:'10px', fontWeight:700, letterSpacing:'2px', color:'var(--mu)', textTransform:'uppercase', marginBottom:'10px' }}>{children}</div>
}

function LicRow({ l }) {
  const isLife = l.status === 'active' && !l.expires_at
  const type   = isLife ? 'lifetime' : l.status === 'active' ? 'active' : 'expired'
  const label  = isLife ? 'Lifetime' : l.duration_type === '7day' ? '7-Day' : '31-Day'
  const expiry = isLife ? 'Never expires' : l.expires_at
    ? new Date(l.expires_at).toLocaleDateString('en-GB', { day:'numeric', month:'long', year:'numeric' }) : '—'
  return (
    <div style={{ background:'var(--s1)', border:'1px solid var(--b1)', borderRadius:'10px', padding:'14px 18px', display:'flex', alignItems:'center', gap:'14px', transition:'.12s' }}>
      <span style={{ fontFamily:'JetBrains Mono,monospace', fontSize:'11px', color:'var(--p)', flex:1 }}>{l.key}</span>
      <span style={{ fontSize:'13px', fontWeight:600, minWidth:'150px' }}>{l.products?.name}</span>
      <Tag type={type}>{label}</Tag>
      <span style={{ fontSize:'11px', color:'var(--mu)', fontFamily:'JetBrains Mono,monospace', minWidth:'120px', textAlign:'right' }}>{expiry}</span>
    </div>
  )
}
