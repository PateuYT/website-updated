export const dynamic = 'force-dynamic'
import { createClient } from '@/lib/supabase-server'
import Link from 'next/link'
import { Tag } from '@/components/Card'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const discordId = user.user_metadata?.sub || user.id

  const { data: dbUser } = await supabase
    .from('users').select('id').eq('discord_id', discordId).single()

  let licenses = []
  if (dbUser) {
    await supabase.from('license_keys').update({ status:'expired' })
      .eq('user_id', dbUser.id).eq('status','active').lt('expires_at', new Date().toISOString())
    const { data } = await supabase.from('license_keys')
      .select('*, products(name)').eq('user_id', dbUser.id)
      .order('activated_at', { ascending:false }).limit(5)
    licenses = data || []
  }

  const activeCount = licenses.filter(l => l.status === 'active').length
  const nextExpiry  = licenses.filter(l => l.status === 'active' && l.expires_at)
    .sort((a,b) => new Date(a.expires_at) - new Date(b.expires_at))[0]
  const username = user.user_metadata?.username || user.user_metadata?.full_name || user.email?.split('@')[0]

  return (
    <div className="animate-fade-up">
      {/* Top cards - Supreme style */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'12px', marginBottom:'20px' }}>
        <StatCard label="User ID" icon="ti-id-badge" value={`#${dbUser?.id || '—'}`} color="var(--p)" mono />
        <StatCard label="Subscription" icon="ti-key"
          value={activeCount > 0 ? `${activeCount} Active` : 'No Active Plan'}
          color={activeCount > 0 ? 'var(--ok)' : 'var(--er)'} />
        <StatCard label="Next Expiry" icon="ti-clock"
          value={nextExpiry ? daysLeft(nextExpiry.expires_at)+'d left' : activeCount > 0 ? 'Lifetime' : '—'}
          color="var(--wn)" />
      </div>

      {/* Account Info */}
      <div style={{ fontSize:'10px', fontWeight:700, letterSpacing:'2px', color:'var(--mu)', textTransform:'uppercase', marginBottom:'10px' }}>
        Account Info
      </div>
      <div style={{ background:'var(--s1)', border:'1px solid var(--b1)', borderRadius:'12px', marginBottom:'20px', overflow:'hidden' }}>
        {[
          ['Username', username],
          ['Email', user.email],
          ['Status', 'Registered'],
          ['Joined', new Date(user.created_at).toLocaleDateString('en-GB', { day:'numeric', month:'long', year:'numeric' })],
        ].map(([k,v]) => (
          <div key={k} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 18px', borderBottom:'1px solid var(--b1)' }}>
            <span style={{ fontSize:'12px', color:'var(--mu2)', fontWeight:500 }}>{k}</span>
            <span style={{ fontSize:'12px', fontWeight:600, color:'var(--tx)', fontFamily:'JetBrains Mono,monospace' }}>{v}</span>
          </div>
        ))}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 18px' }}>
          <span style={{ fontSize:'12px', color:'var(--mu2)', fontWeight:500 }}>Group</span>
          <Tag type="active">Registered</Tag>
        </div>
      </div>

      {/* Recent licenses */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'10px' }}>
        <div style={{ fontSize:'10px', fontWeight:700, letterSpacing:'2px', color:'var(--mu)', textTransform:'uppercase' }}>Recent Subscriptions</div>
        <Link href="/dashboard/licenses" style={{ fontSize:'11px', color:'var(--p)', fontWeight:500, textDecoration:'none' }}>View all →</Link>
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:'6px' }}>
        {licenses.length === 0 && (
          <div style={{ background:'var(--s1)', border:'1px solid var(--b1)', borderRadius:'10px', padding:'20px', textAlign:'center', color:'var(--mu)', fontSize:'12px', fontFamily:'JetBrains Mono,monospace' }}>
            No subscriptions yet. <Link href="/dashboard/products" style={{ color:'var(--p)', textDecoration:'none' }}>Visit Shop →</Link>
          </div>
        )}
        {licenses.map(l => <LicRow key={l.id} l={l} />)}
      </div>
    </div>
  )
}

function StatCard({ label, icon, value, color, mono }) {
  return (
    <div style={{ background:'var(--s1)', border:'1px solid var(--b1)', borderRadius:'12px', padding:'18px', transition:'.12s' }}>
      <div style={{ fontSize:'10px', fontWeight:700, letterSpacing:'1.5px', color:'var(--mu)', textTransform:'uppercase', fontFamily:'JetBrains Mono,monospace', marginBottom:'10px', display:'flex', alignItems:'center', gap:'6px' }}>
        <i className={`ti ${icon}`} style={{ fontSize:'14px' }} />{label}
      </div>
      <div style={{ fontSize:'26px', fontWeight:800, color, lineHeight:1, fontFamily: mono ? 'JetBrains Mono,monospace' : 'Inter,sans-serif' }}>{value}</div>
    </div>
  )
}

function LicRow({ l }) {
  const isLife = l.status === 'active' && !l.expires_at
  const type   = isLife ? 'lifetime' : l.status === 'active' ? 'active' : 'expired'
  const label  = isLife ? 'Lifetime' : l.duration_type === '7day' ? '7-Day' : '31-Day'
  const expiry = isLife ? 'Never expires' : l.expires_at
    ? new Date(l.expires_at).toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' }) : '—'
  return (
    <div style={{ background:'var(--s1)', border:'1px solid var(--b1)', borderRadius:'10px', padding:'12px 16px', display:'flex', alignItems:'center', gap:'12px', transition:'.12s' }}>
      <span style={{ fontFamily:'JetBrains Mono,monospace', fontSize:'11px', color:'var(--p)', flex:1 }}>{l.key}</span>
      <span style={{ fontSize:'12px', fontWeight:600, minWidth:'140px' }}>{l.products?.name}</span>
      <Tag type={type}>{label}</Tag>
      <span style={{ fontSize:'11px', color:'var(--mu)', fontFamily:'JetBrains Mono,monospace', minWidth:'90px', textAlign:'right' }}>{expiry}</span>
    </div>
  )
}

function daysLeft(d) { return Math.max(0, Math.ceil((new Date(d)-new Date())/86400000)) }
