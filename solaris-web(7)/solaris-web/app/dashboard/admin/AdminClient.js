'use client'
import { useState } from 'react'

export default function AdminClient({ users, keys, tickets, products }) {
  const [tab, setTab]   = useState('overview')
  const [msg, setMsg]   = useState(null)
  const [form, setForm] = useState({ product:'', duration:'31day', amount:1, userId:'', note:'' })

  const activeKeys  = keys.filter(k => k.status === 'active').length
  const unusedKeys  = keys.filter(k => k.status === 'unused').length
  const openTickets = tickets.filter(t => t.status === 'open').length

  async function generateKeys() {
    const res = await fetch('/api/admin/genkey', {
      method: 'POST',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify(form)
    })
    const data = await res.json()
    setMsg(res.ok ? { type:'success', text:`Generated ${data.keys?.length} key(s) successfully.` } : { type:'error', text: data.error })
  }

  async function deliverKey() {
    const res = await fetch('/api/admin/deliver', {
      method: 'POST',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify(form)
    })
    const data = await res.json()
    setMsg(res.ok ? { type:'success', text:`Key delivered to user via Discord DM.` } : { type:'error', text: data.error })
  }

  async function revokeKey(keyId) {
    await fetch('/api/admin/revoke', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ keyId }) })
    setMsg({ type:'success', text:'Key revoked.' })
  }

  const tabs = [
    { id:'overview', icon:'ti-layout-dashboard', label:'Overview' },
    { id:'keys',     icon:'ti-key',              label:'Keys'     },
    { id:'users',    icon:'ti-users',            label:'Users'    },
    { id:'tickets',  icon:'ti-message-circle',   label:'Tickets'  },
    { id:'generate', icon:'ti-plus',             label:'Generate' },
  ]

  return (
    <div className="animate-fade-up">
      <div className="flex items-center gap-2 mb-6 p-1 rounded-xl border border-border" style={{ background:'#141228' }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all"
            style={tab === t.id
              ? { background:'linear-gradient(135deg,#7c5cdb,#9b7ef8)', color:'white' }
              : { color:'#9088b8', background:'transparent' }}>
            <i className={`ti ${t.icon} text-sm`} />{t.label}
            {t.id === 'tickets' && openTickets > 0 && (
              <span className="ml-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold"
                style={{ background:'#f87171', color:'white' }}>{openTickets}</span>
            )}
          </button>
        ))}
      </div>

      {msg && (
        <div className="mb-4 flex items-center gap-3 rounded-xl px-4 py-3 text-xs font-mono"
          style={msg.type === 'success'
            ? { background:'rgba(74,222,128,.06)', border:'1px solid rgba(74,222,128,.2)', color:'#4ade80' }
            : { background:'rgba(248,113,113,.06)', border:'1px solid rgba(248,113,113,.2)', color:'#f87171' }}>
          <i className={`ti ${msg.type === 'success' ? 'ti-check' : 'ti-alert-circle'} text-base`} />
          {msg.text}
          <button onClick={() => setMsg(null)} className="ml-auto text-muted hover:text-white"><i className="ti ti-x text-sm" /></button>
        </div>
      )}

      {/* OVERVIEW */}
      {tab === 'overview' && (
        <div>
          <div className="grid grid-cols-4 gap-3 mb-6">
            {[
              ['ti-users','#9b7ef8',users.length,'total users'],
              ['ti-key','#4ade80',activeKeys,'active keys'],
              ['ti-inbox','#60a5fa',unusedKeys,'unused keys'],
              ['ti-message-circle','#f87171',openTickets,'open tickets'],
            ].map(([icon,color,val,label]) => (
              <div key={label} className="bg-s1 border border-border rounded-2xl p-5 relative overflow-hidden transition-all hover:border-border2">
                <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background:`linear-gradient(90deg,${color}88,${color})` }} />
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg mb-3"
                  style={{ background:`${color}18`, border:`1px solid ${color}28`, color }}>
                  <i className={`ti ${icon}`} />
                </div>
                <div className="text-3xl font-extrabold mb-1" style={{ color }}>{val}</div>
                <div className="text-xs text-muted2 font-mono">{label}</div>
              </div>
            ))}
          </div>

          <div className="text-xs tracking-widest text-muted font-mono uppercase mb-3">recent tickets</div>
          <div className="flex flex-col gap-2">
            {tickets.slice(0,5).map(t => (
              <div key={t.id} className="bg-s1 border border-border rounded-xl px-4 py-3 flex items-center gap-3 transition-all hover:border-border2">
                <i className="ti ti-message-circle text-p2" />
                <span className="text-sm font-semibold flex-1">{t.subject}</span>
                <span className="text-xs text-muted font-mono">{t.users?.discord_username}</span>
                <StatusBadge status={t.status} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* KEYS */}
      {tab === 'keys' && (
        <div>
          <div className="bg-s1 border border-border rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <span className="text-xs font-mono text-muted uppercase tracking-widest">License Keys</span>
              <span className="text-xs text-muted font-mono">{keys.length} total</span>
            </div>
            <div className="overflow-y-auto" style={{ maxHeight:'380px' }}>
              <table className="w-full">
                <thead><tr className="border-b border-border">
                  {['Key','Product','User','Duration','Status','Expires',''].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-[10px] tracking-widest text-muted font-mono uppercase font-medium">{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {keys.map(k => (
                    <tr key={k.id} className="border-b border-border/50 hover:bg-s2 transition-colors">
                      <td className="px-4 py-3 font-mono text-xs text-p2">{k.key}</td>
                      <td className="px-4 py-3 text-xs font-semibold">{k.products?.name || '—'}</td>
                      <td className="px-4 py-3 text-xs text-muted2">{k.users?.discord_username || 'Unassigned'}</td>
                      <td className="px-4 py-3 text-xs text-muted font-mono">{k.duration_type}</td>
                      <td className="px-4 py-3"><StatusBadge status={k.status} /></td>
                      <td className="px-4 py-3 text-xs text-muted font-mono">
                        {k.expires_at ? new Date(k.expires_at).toLocaleDateString('en-GB') : k.status === 'active' ? '∞' : '—'}
                      </td>
                      <td className="px-4 py-3">
                        {k.status !== 'banned' && (
                          <button onClick={() => revokeKey(k.id)}
                            className="text-[10px] px-2.5 py-1 rounded-lg font-bold transition-all"
                            style={{ background:'rgba(248,113,113,.08)', border:'1px solid rgba(248,113,113,.15)', color:'#f87171' }}>
                            Revoke
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* USERS */}
      {tab === 'users' && (
        <div className="bg-s1 border border-border rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-border">
            <span className="text-xs font-mono text-muted uppercase tracking-widest">{users.length} registered users</span>
          </div>
          <table className="w-full">
            <thead><tr className="border-b border-border">
              {['Username','Discord ID','Joined',''].map(h => (
                <th key={h} className="px-4 py-3 text-left text-[10px] tracking-widest text-muted font-mono uppercase font-medium">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} className="border-b border-border/50 hover:bg-s2 transition-colors">
                  <td className="px-4 py-3 text-sm font-semibold">{u.discord_username || 'Unknown'}</td>
                  <td className="px-4 py-3 text-xs text-muted2 font-mono">{u.discord_id}</td>
                  <td className="px-4 py-3 text-xs text-muted font-mono">{new Date(u.created_at).toLocaleDateString('en-GB')}</td>
                  <td className="px-4 py-3">
                    <button className="text-[10px] px-2.5 py-1 rounded-lg font-bold text-p1 transition-all"
                      style={{ background:'rgba(155,126,248,.08)', border:'1px solid rgba(155,126,248,.15)' }}>
                      View Keys
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TICKETS */}
      {tab === 'tickets' && (
        <div className="flex flex-col gap-3">
          {tickets.map(t => (
            <div key={t.id} className="bg-s1 border border-border rounded-xl px-5 py-4 flex items-center gap-4 transition-all hover:border-border2">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background:'rgba(155,126,248,.1)', border:'1px solid rgba(155,126,248,.15)' }}>
                <i className="ti ti-message-circle text-p2" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold mb-0.5">{t.subject}</div>
                <div className="text-xs text-muted font-mono">{t.users?.discord_username} · {new Date(t.created_at).toLocaleDateString('en-GB')}</div>
              </div>
              <StatusBadge status={t.status} />
              <a href={`/dashboard/tickets`}
                className="text-[10px] px-2.5 py-1 rounded-lg font-bold text-p1 transition-all"
                style={{ background:'rgba(155,126,248,.08)', border:'1px solid rgba(155,126,248,.15)' }}>
                Reply
              </a>
            </div>
          ))}
        </div>
      )}

      {/* GENERATE */}
      {tab === 'generate' && (
        <div className="grid grid-cols-2 gap-5">
          <div className="bg-s1 border border-border rounded-2xl p-6">
            <div className="flex items-center gap-2 text-sm font-bold mb-5">
              <i className="ti ti-key text-p2" /> Generate Keys
            </div>
            <p className="text-xs text-muted2 font-mono mb-5 leading-relaxed">
              Generate a batch of unused keys for a product and duration. Keys can be delivered manually or via the Deliver tab.
            </p>
            <div className="space-y-4">
              <Field label="Product">
                <select value={form.product} onChange={e=>setForm({...form,product:e.target.value})}
                  className="w-full bg-bg border border-border rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-p2">
                  <option value="">Select product...</option>
                  {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </Field>
              <Field label="Duration">
                <select value={form.duration} onChange={e=>setForm({...form,duration:e.target.value})}
                  className="w-full bg-bg border border-border rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-p2">
                  <option value="7day">7 Days</option>
                  <option value="31day">31 Days</option>
                  <option value="lifetime">Lifetime</option>
                </select>
              </Field>
              <Field label="Amount (max 50)">
                <input type="number" min={1} max={50} value={form.amount} onChange={e=>setForm({...form,amount:parseInt(e.target.value)})}
                  className="w-full bg-bg border border-border rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-p2" />
              </Field>
              <Field label="Internal Note (optional)">
                <input value={form.note} onChange={e=>setForm({...form,note:e.target.value})}
                  placeholder="e.g. Batch for giveaway"
                  className="w-full bg-bg border border-border rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-p2" />
              </Field>
              <button onClick={generateKeys}
                className="w-full py-2.5 rounded-xl font-bold text-sm text-white transition-all hover:opacity-88"
                style={{ background:'linear-gradient(135deg,#7c5cdb,#9b7ef8)' }}>
                <i className="ti ti-plus mr-1" /> Generate Keys
              </button>
            </div>
          </div>

          <div className="bg-s1 border border-border rounded-2xl p-6">
            <div className="flex items-center gap-2 text-sm font-bold mb-5">
              <i className="ti ti-send text-p2" style={{ color:'#4ade80' }} /> Deliver Key to User
            </div>
            <p className="text-xs text-muted2 font-mono mb-5 leading-relaxed">
              Confirm a payment and deliver a fresh key directly to a user's Discord DMs. The key is generated, activated, and sent automatically.
            </p>
            <div className="space-y-4">
              <Field label="Discord User ID">
                <input value={form.userId} onChange={e=>setForm({...form,userId:e.target.value})}
                  placeholder="e.g. 1234567890"
                  className="w-full bg-bg border border-border rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-p2 font-mono" />
              </Field>
              <Field label="Product">
                <select value={form.product} onChange={e=>setForm({...form,product:e.target.value})}
                  className="w-full bg-bg border border-border rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-p2">
                  <option value="">Select product...</option>
                  {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </Field>
              <Field label="Duration">
                <select value={form.duration} onChange={e=>setForm({...form,duration:e.target.value})}
                  className="w-full bg-bg border border-border rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-p2">
                  <option value="7day">7 Days</option>
                  <option value="31day">31 Days</option>
                  <option value="lifetime">Lifetime</option>
                </select>
              </Field>
              <Field label="Payment Note">
                <input value={form.note} onChange={e=>setForm({...form,note:e.target.value})}
                  placeholder="e.g. PayPal TX-8X2930482K confirmed"
                  className="w-full bg-bg border border-border rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-p2" />
              </Field>
              <button onClick={deliverKey}
                className="w-full py-2.5 rounded-xl font-bold text-sm text-white transition-all hover:opacity-88"
                style={{ background:'linear-gradient(135deg,#0f6e56,#1d9e75)' }}>
                <i className="ti ti-send mr-1" /> Deliver & DM Key
              </button>
            </div>
          </div>
        </div>
      )}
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

function StatusBadge({ status }) {
  const styles = {
    active:   { bg:'rgba(74,222,128,.1)',   text:'#4ade80', border:'rgba(74,222,128,.2)'   },
    unused:   { bg:'rgba(96,165,250,.08)',  text:'#60a5fa', border:'rgba(96,165,250,.2)'   },
    expired:  { bg:'rgba(248,113,113,.08)', text:'#f87171', border:'rgba(248,113,113,.15)' },
    banned:   { bg:'rgba(248,113,113,.08)', text:'#f87171', border:'rgba(248,113,113,.15)' },
    open:     { bg:'rgba(96,165,250,.08)',  text:'#60a5fa', border:'rgba(96,165,250,.2)'   },
    closed:   { bg:'rgba(74,222,128,.08)',  text:'#4ade80', border:'rgba(74,222,128,.2)'   },
    lifetime: { bg:'rgba(155,126,248,.1)',  text:'#b69fff', border:'rgba(155,126,248,.2)'  },
  }
  const s = styles[status] || styles.unused
  return (
    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider font-mono uppercase"
      style={{ background:s.bg, color:s.text, border:`1px solid ${s.border}` }}>
      {status}
    </span>
  )
}
