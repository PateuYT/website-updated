'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase-client'
import { useRouter } from 'next/navigation'
import SolarisLogo from '@/components/SolarisLogo'

export default function AuthPage() {
  const [tab, setTab]         = useState('login')
  const [email, setEmail]     = useState('')
  const [password, setPass]   = useState('')
  const [username, setUser]   = useState('')
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  async function handleLogin(e) {
    e.preventDefault()
    setLoading(true); setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError(error.message)
    else router.push('/dashboard')
    setLoading(false)
  }

  async function handleRegister(e) {
    e.preventDefault()
    setLoading(true); setError('')
    const { error } = await supabase.auth.signUp({
      email, password,
      options: { data: { username } }
    })
    if (error) setError(error.message)
    else { setError(''); setTab('login'); alert('Check your email to confirm your account!') }
    setLoading(false)
  }

  async function handleDiscord() {
    await supabase.auth.signInWithOAuth({
      provider: 'discord',
      options: { redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback` }
    })
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-bg z-10">
      {/* Glow */}
      <div className="absolute w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(124,92,219,.15) 0%, transparent 60%)', top:'50%', left:'50%', transform:'translate(-50%,-50%)' }} />

      <div className="relative z-10 w-[420px] animate-fade-up">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <SolarisLogo size={44} />
          <span className="text-4xl font-black tracking-wide"
            style={{ background: 'linear-gradient(135deg,#e0d4ff,#9b7ef8)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
            Solaris
          </span>
        </div>

        <div className="rounded-2xl p-9 border border-border"
          style={{ background: 'rgba(14,12,26,0.85)', backdropFilter:'blur(20px)', boxShadow:'0 0 80px rgba(92,63,181,.12),0 20px 60px rgba(0,0,0,.4)' }}>

          {/* Tabs */}
          <div className="flex gap-1 mb-7 p-1 rounded-xl bg-s2 border border-border">
            {['login','register'].map(t => (
              <button key={t} onClick={() => { setTab(t); setError('') }}
                className="flex-1 py-2 rounded-lg text-sm font-semibold capitalize transition-all"
                style={{ background: tab===t ? 'linear-gradient(135deg,#7c5cdb,#9b7ef8)' : 'transparent',
                  color: tab===t ? 'white' : '#9088b8' }}>
                {t}
              </button>
            ))}
          </div>

          {/* Discord */}
          <button onClick={handleDiscord}
            className="w-full py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2 mb-5 transition-all hover:opacity-90"
            style={{ background:'#5865F2', boxShadow:'0 4px 15px rgba(88,101,242,.3)' }}>
            <DiscordIcon />
            {tab === 'login' ? 'Continue with Discord' : 'Sign up with Discord'}
          </button>

          <div className="flex items-center gap-3 mb-5 text-muted text-xs font-mono">
            <div className="flex-1 h-px bg-border" />or<div className="flex-1 h-px bg-border" />
          </div>

          {/* Form */}
          <form onSubmit={tab === 'login' ? handleLogin : handleRegister} className="space-y-4">
            {tab === 'register' && (
              <Field label="Username">
                <input value={username} onChange={e=>setUser(e.target.value)}
                  placeholder="cooluser" required
                  className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-white outline-none transition-all focus:border-p2"
                  style={{ fontFamily:'Outfit,sans-serif' }} />
              </Field>
            )}
            <Field label="Email">
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)}
                placeholder="you@email.com" required
                className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-white outline-none transition-all focus:border-p2"
                style={{ fontFamily:'Outfit,sans-serif' }} />
            </Field>
            <Field label="Password">
              <input type="password" value={password} onChange={e=>setPass(e.target.value)}
                placeholder="••••••••" required
                className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-white outline-none transition-all focus:border-p2"
                style={{ fontFamily:'Outfit,sans-serif' }} />
            </Field>

            {error && (
              <div className="text-red-400 text-xs font-mono bg-red-400/5 border border-red-400/20 rounded-xl px-4 py-3">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-xl font-bold text-white text-sm tracking-wide transition-all hover:opacity-90 disabled:opacity-50"
              style={{ background:'linear-gradient(135deg,#7c5cdb,#9b7ef8)', boxShadow:'0 4px 20px rgba(124,92,219,.3)' }}>
              {loading ? 'Please wait...' : tab === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold tracking-widest text-muted2 uppercase font-mono mb-2">{label}</label>
      {children}
    </div>
  )
}

function DiscordIcon() {
  return (
    <svg width="20" height="15" viewBox="0 0 20 15" fill="none">
      <path d="M16.93 1.24A17.17 17.17 0 0012.82.5a.07.07 0 00-.07.03c-.18.31-.38.72-.52 1.04a15.84 15.84 0 00-4.46 0A10.85 10.85 0 007.25.53a.07.07 0 00-.07-.03A17.13 17.13 0 003.07 1.24a.06.06 0 00-.03.03C.46 5.1-.28 8.86.09 12.57c0 .02.01.04.03.05a17.24 17.24 0 005.07 2.51.07.07 0 00.08-.02c.39-.52.74-1.07 1.04-1.65a.07.07 0 00-.04-.09 11.35 11.35 0 01-1.59-.75.07.07 0 010-.11l.32-.24a.07.07 0 01.07-.01c3.34 1.5 6.96 1.5 10.26 0a.07.07 0 01.07.01l.32.24a.07.07 0 010 .11 10.5 10.5 0 01-1.59.74.07.07 0 00-.04.1c.31.57.66 1.12 1.04 1.64a.07.07 0 00.08.02 17.2 17.2 0 005.08-2.51.07.07 0 00.03-.05c.43-4.34-.71-8.1-3.03-11.3a.05.05 0 00-.03-.03z" fill="white"/>
    </svg>
  )
}
