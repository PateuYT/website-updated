'use client'
import { useState } from 'react'

export default function RedeemPage() {
  const [key, setKey]       = useState('')
  const [status, setStatus] = useState(null) // null | 'loading' | 'success' | 'error'
  const [msg, setMsg]       = useState('')

  function formatKey(val) {
    const clean = val.replace(/[^a-zA-Z0-9]/g, '').toUpperCase()
    let out = ''
    for (let i = 0; i < clean.length && i < 16; i++) {
      if (i > 0 && i % 4 === 0) out += '-'
      out += clean[i]
    }
    return out
  }

  async function handleRedeem(e) {
    e.preventDefault()
    if (key.length < 19) { setStatus('error'); setMsg('Key must be XXXX-XXXX-XXXX-XXXX format.'); return }

    setStatus('loading')
    try {
      const res  = await fetch('/api/keys/redeem', {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({ key }),
      })
      const data = await res.json()
      if (!res.ok) { setStatus('error'); setMsg(data.error || 'Activation failed.') }
      else { setStatus('success'); setMsg(`Key activated! Product: ${data.product} · ${data.durationType}`); setKey('') }
    } catch {
      setStatus('error'); setMsg('Network error. Try again.')
    }
  }

  return (
    <div className="animate-fade-up max-w-lg">
      <div className="bg-s1 border border-border rounded-2xl p-8">
        <h1 className="text-xl font-extrabold mb-1.5">Activate License</h1>
        <p className="text-xs text-muted2 font-mono mb-6 leading-relaxed">
          Enter your key to activate a product on your account.<br/>
          Each key is single-use and bound to your account.
        </p>

        <form onSubmit={handleRedeem}>
          <div className="flex gap-2.5 mb-3.5">
            <input
              value={key}
              onChange={e => setKey(formatKey(e.target.value))}
              placeholder="XXXX-XXXX-XXXX-XXXX"
              maxLength={19}
              className="flex-1 rounded-xl px-4 py-3 text-p1 font-mono text-base tracking-[2px] outline-none transition-all border border-border focus:border-p2"
              style={{ background:'rgba(7,6,15,.8)', fontFamily:'JetBrains Mono,monospace',
                boxShadow: key.length === 19 ? '0 0 0 3px rgba(155,126,248,.1)' : 'none' }} />
            <button type="submit" disabled={status==='loading'}
              className="px-5 py-3 rounded-xl font-bold text-sm text-white tracking-wide transition-all hover:opacity-88 disabled:opacity-50 flex-shrink-0"
              style={{ background:'linear-gradient(135deg,#7c5cdb,#9b7ef8)', boxShadow:'0 4px 15px rgba(124,92,219,.3)' }}>
              {status === 'loading' ? '...' : 'Activate'}
            </button>
          </div>
          <p className="text-xs text-muted font-mono">Format: XXXX-XXXX-XXXX-XXXX · Case-insensitive</p>
        </form>

        {status === 'success' && (
          <div className="mt-5 flex items-start gap-3 rounded-xl px-4 py-4"
            style={{ background:'rgba(74,222,128,.06)', border:'1px solid rgba(74,222,128,.2)' }}>
            <span className="text-green-400 text-lg">✓</span>
            <div>
              <div className="text-xs font-bold tracking-wider text-green-400 mb-1">LICENSE ACTIVATED</div>
              <div className="text-xs text-muted2 font-mono">{msg}</div>
            </div>
          </div>
        )}
        {status === 'error' && (
          <div className="mt-5 flex items-start gap-3 rounded-xl px-4 py-4"
            style={{ background:'rgba(248,113,113,.06)', border:'1px solid rgba(248,113,113,.2)' }}>
            <span className="text-red-400 text-lg">✕</span>
            <div>
              <div className="text-xs font-bold tracking-wider text-red-400 mb-1">ACTIVATION FAILED</div>
              <div className="text-xs text-muted2 font-mono">{msg}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
