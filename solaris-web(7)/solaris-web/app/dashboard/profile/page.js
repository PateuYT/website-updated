'use client'
export const dynamic = 'force-dynamic'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase-client'
import { useRouter } from 'next/navigation'
import { Tag } from '@/components/Card'

export default function ProfilePage() {
  const [user, setUser]       = useState(null)
  const [username, setUname]  = useState('')
  const [newPass, setNPass]   = useState('')
  const [confPass, setCPass]  = useState('')
  const [msg, setMsg]         = useState(null)
  const [loading, setLoading] = useState(false)
  const supabase = createClient()
  const router   = useRouter()

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) return router.push('/auth')
      setUser(user)
      setUname(user.user_metadata?.username || user.user_metadata?.full_name || user.email?.split('@')[0])
    })
  }, [])

  async function saveProfile(e) {
    e.preventDefault(); setLoading(true); setMsg(null)
    const { error } = await supabase.auth.updateUser({ data: { username } })
    setMsg(error ? { t:'er', txt:error.message } : { t:'ok', txt:'Profile updated.' })
    setLoading(false)
  }

  async function updatePassword(e) {
    e.preventDefault()
    if (newPass !== confPass) { setMsg({ t:'er', txt:'Passwords do not match.' }); return }
    if (newPass.length < 8)   { setMsg({ t:'er', txt:'Minimum 8 characters.' }); return }
    setLoading(true); setMsg(null)
    const { error } = await supabase.auth.updateUser({ password: newPass })
    setMsg(error ? { t:'er', txt:error.message } : { t:'ok', txt:'Password updated.' })
    setNPass(''); setCPass(''); setLoading(false)
  }

  const initials = username?.slice(0,2).toUpperCase() || 'SL'
  const isDiscord = user?.app_metadata?.provider === 'discord'

  const inp = { width:'100%', background:'var(--s2)', border:'1px solid var(--b1)', borderRadius:'8px', padding:'9px 12px', color:'var(--tx)', fontSize:'13px', outline:'none', fontFamily:'Inter,sans-serif', marginBottom:'12px' }
  const lbl = { display:'block', fontSize:'10px', fontWeight:700, letterSpacing:'1.5px', color:'var(--mu)', textTransform:'uppercase', fontFamily:'JetBrains Mono,monospace', marginBottom:'5px' }
  const card = { background:'var(--s1)', border:'1px solid var(--b1)', borderRadius:'12px', padding:'18px' }
  const btn  = { width:'100%', padding:'9px', borderRadius:'8px', background:'var(--p)', color:'white', border:'none', fontSize:'12px', fontWeight:700, cursor:'pointer', fontFamily:'Inter,sans-serif', marginTop:'4px', opacity: loading ? .5 : 1 }

  return (
    <div className="animate-fade-up">
      {/* Header */}
      <div style={{ ...card, display:'flex', alignItems:'center', gap:'16px', marginBottom:'16px' }}>
        <div style={{ width:'56px', height:'56px', borderRadius:'50%', background:'var(--p)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'20px', fontWeight:800, color:'white', flexShrink:0 }}>{initials}</div>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:'18px', fontWeight:800, marginBottom:'2px' }}>{username}</div>
          <div style={{ fontSize:'11px', color:'var(--mu)', fontFamily:'JetBrains Mono,monospace' }}>{user?.email}</div>
        </div>
        <div style={{ display:'flex', gap:'6px' }}>
          {isDiscord && <Tag type="open">Discord</Tag>}
          <Tag type="active">Member</Tag>
        </div>
      </div>

      {msg && (
        <div style={{ marginBottom:'12px', padding:'10px 14px', borderRadius:'8px', fontSize:'12px', fontFamily:'JetBrains Mono,monospace',
          background: msg.t==='ok' ? 'rgba(34,197,94,.06)' : 'rgba(239,68,68,.06)',
          border: msg.t==='ok' ? '1px solid rgba(34,197,94,.2)' : '1px solid rgba(239,68,68,.2)',
          color: msg.t==='ok' ? 'var(--ok)' : 'var(--er)' }}>
          {msg.txt}
        </div>
      )}

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
        <div style={card}>
          <div style={{ fontSize:'12px', fontWeight:700, marginBottom:'14px', display:'flex', alignItems:'center', gap:'6px' }}>
            <i className="ti ti-user" style={{ color:'var(--p)' }} />Account Info
          </div>
          <form onSubmit={saveProfile}>
            <label style={lbl}>Username</label>
            <input value={username} onChange={e=>setUname(e.target.value)} style={inp} />
            <label style={lbl}>Email</label>
            <input value={user?.email||''} disabled style={{ ...inp, opacity:.5 }} />
            <label style={lbl}>Discord ID</label>
            <input value={user?.user_metadata?.sub||user?.id||'—'} disabled style={{ ...inp, opacity:.5, fontFamily:'JetBrains Mono,monospace' }} />
            <button type="submit" disabled={loading} style={btn}>Save Changes</button>
          </form>
        </div>

        <div style={card}>
          <div style={{ fontSize:'12px', fontWeight:700, marginBottom:'14px', display:'flex', alignItems:'center', gap:'6px' }}>
            <i className="ti ti-lock" style={{ color:'var(--p)' }} />Security
          </div>
          {isDiscord ? (
            <div style={{ textAlign:'center', padding:'30px 0' }}>
              <i className="ti ti-brand-discord" style={{ fontSize:'32px', color:'var(--mu)', display:'block', marginBottom:'10px' }} />
              <div style={{ fontSize:'13px', fontWeight:700, marginBottom:'6px' }}>Discord account</div>
              <p style={{ fontSize:'12px', color:'var(--mu2)', fontFamily:'JetBrains Mono,monospace', lineHeight:1.6 }}>
                Password is managed through your Discord account settings.
              </p>
            </div>
          ) : (
            <form onSubmit={updatePassword}>
              <label style={lbl}>New Password</label>
              <input type="password" value={newPass} onChange={e=>setNPass(e.target.value)} placeholder="••••••••" style={inp} />
              <label style={lbl}>Confirm Password</label>
              <input type="password" value={confPass} onChange={e=>setCPass(e.target.value)} placeholder="••••••••" style={inp} />
              <button type="submit" disabled={loading} style={btn}>Update Password</button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
