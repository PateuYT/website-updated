'use client'
import { useState, useEffect, useRef } from 'react'
import { createClient } from '@/lib/supabase-client'

export default function TicketsClient({ tickets: initial, userId, username }) {
  const [tickets, setTickets]     = useState(initial)
  const [active, setActive]       = useState(null)
  const [messages, setMessages]   = useState([])
  const [reply, setReply]         = useState('')
  const [subject, setSubject]     = useState('')
  const [body, setBody]           = useState('')
  const [creating, setCreating]   = useState(false)
  const [loading, setLoading]     = useState(false)
  const msgsRef = useRef(null)
  const supabase = createClient()

  // Load messages for active ticket
  useEffect(() => {
    if (!active) return
    loadMessages(active.id)

    // Realtime subscription
    const channel = supabase
      .channel(`ticket-${active.id}`)
      .on('postgres_changes', {
        event: 'INSERT', schema: 'public', table: 'ticket_messages',
        filter: `ticket_id=eq.${active.id}`
      }, payload => {
        setMessages(prev => [...prev, payload.new])
        setTimeout(() => msgsRef.current?.scrollTo(0, msgsRef.current.scrollHeight), 50)
      })
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [active?.id])

  async function loadMessages(ticketId) {
    setLoading(true)
    const { data } = await supabase
      .from('ticket_messages')
      .select('*')
      .eq('ticket_id', ticketId)
      .order('created_at', { ascending: true })
    setMessages(data || [])
    setLoading(false)
    setTimeout(() => msgsRef.current?.scrollTo(0, msgsRef.current.scrollHeight), 50)
  }

  async function createTicket(e) {
    e.preventDefault()
    if (!subject.trim() || !body.trim()) return
    setLoading(true)

    const { data: ticket } = await supabase
      .from('tickets')
      .insert({ user_id: userId, subject, status: 'open' })
      .select().single()

    if (ticket) {
      await supabase.from('ticket_messages').insert({
        ticket_id: ticket.id, sender_id: userId,
        sender_name: username, content: body, is_admin: false
      })
      setTickets(prev => [ticket, ...prev])
      setActive(ticket)
      setCreating(false)
      setSubject('')
      setBody('')
    }
    setLoading(false)
  }

  async function sendReply(e) {
    e.preventDefault()
    if (!reply.trim() || !active) return

    await supabase.from('ticket_messages').insert({
      ticket_id: active.id, sender_id: userId,
      sender_name: username, content: reply, is_admin: false
    })
    setReply('')
  }

  async function closeTicket(ticketId) {
    await supabase.from('tickets').update({ status: 'closed' }).eq('id', ticketId)
    setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, status: 'closed' } : t))
    if (active?.id === ticketId) setActive(prev => ({ ...prev, status: 'closed' }))
  }

  const statusStyle = {
    open:   { bg:'rgba(96,165,250,.08)',   text:'#60a5fa', border:'rgba(96,165,250,.2)'   },
    closed: { bg:'rgba(74,222,128,.08)',   text:'#4ade80', border:'rgba(74,222,128,.2)'   },
    pending:{ bg:'rgba(251,146,60,.08)',   text:'#fb923c', border:'rgba(251,146,60,.2)'   },
  }

  return (
    <div className="animate-fade-up">
      <div className="flex items-start justify-between mb-5">
        <div>
          <p className="text-xs text-muted2 font-mono leading-relaxed max-w-lg">
            Need help with a payment, key activation, or anything else? Open a ticket below and our admin team will reply as soon as possible — usually within a few hours.
          </p>
        </div>
        {!creating && (
          <button onClick={() => setCreating(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm text-white flex-shrink-0 ml-4 transition-all hover:opacity-88"
            style={{ background:'linear-gradient(135deg,#7c5cdb,#9b7ef8)' }}>
            <i className="ti ti-plus" /> New Ticket
          </button>
        )}
      </div>

      {/* Create form */}
      {creating && (
        <div className="bg-s1 border border-border rounded-2xl p-6 mb-5 animate-fade-up">
          <div className="text-base font-bold mb-1">Open a new ticket</div>
          <p className="text-xs text-muted2 font-mono mb-5 leading-relaxed">
            Describe your issue clearly. Include your order details, payment reference, or key if relevant.
          </p>
          <form onSubmit={createTicket} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold tracking-widest text-muted2 uppercase font-mono mb-2">Subject</label>
              <input value={subject} onChange={e=>setSubject(e.target.value)}
                placeholder="e.g. Payment sent — waiting for key"
                className="w-full bg-bg border border-border rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-p2 transition-all"
                style={{ fontFamily:'Outfit,sans-serif' }} required />
            </div>
            <div>
              <label className="block text-xs font-semibold tracking-widest text-muted2 uppercase font-mono mb-2">Message</label>
              <textarea value={body} onChange={e=>setBody(e.target.value)}
                placeholder="Describe your issue in detail. The more info you provide, the faster we can help."
                rows={4}
                className="w-full bg-bg border border-border rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-p2 transition-all resize-none"
                style={{ fontFamily:'Outfit,sans-serif' }} required />
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={loading}
                className="px-5 py-2.5 rounded-xl font-bold text-sm text-white transition-all hover:opacity-88 disabled:opacity-50"
                style={{ background:'linear-gradient(135deg,#7c5cdb,#9b7ef8)' }}>
                {loading ? 'Creating...' : 'Open Ticket'}
              </button>
              <button type="button" onClick={() => setCreating(false)}
                className="px-5 py-2.5 rounded-xl font-bold text-sm transition-all hover:border-border2"
                style={{ background:'#141228', border:'1px solid #251f45', color:'#9088b8' }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {tickets.length === 0 && !creating ? (
        <div className="bg-s1 border border-border rounded-2xl p-10 text-center">
          <i className="ti ti-message-circle text-4xl text-muted mb-4 block" />
          <div className="text-base font-bold mb-2">No tickets yet</div>
          <p className="text-xs text-muted2 font-mono leading-relaxed mb-5">
            Got a question or issue? Click New Ticket above and our team will get back to you shortly.
          </p>
        </div>
      ) : (
        <div className="grid gap-3">
          {/* Ticket list when none active */}
          {!active && tickets.map(t => {
            const s = statusStyle[t.status] || statusStyle.open
            return (
              <div key={t.id} onClick={() => setActive(t)}
                className="bg-s1 border border-border rounded-xl px-5 py-4 flex items-center gap-4 cursor-pointer transition-all hover:border-border2 hover:bg-s2">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background:'rgba(155,126,248,.1)', border:'1px solid rgba(155,126,248,.15)' }}>
                  <i className="ti ti-message-circle text-p2" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold mb-0.5">{t.subject}</div>
                  <div className="text-xs text-muted font-mono">{new Date(t.created_at).toLocaleDateString('en-GB', { day:'numeric', month:'long', year:'numeric' })}</div>
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] font-bold tracking-wider font-mono uppercase flex-shrink-0"
                  style={{ background:s.bg, color:s.text, border:`1px solid ${s.border}` }}>
                  {t.status}
                </span>
                <i className="ti ti-chevron-right text-muted" />
              </div>
            )
          })}

          {/* Active ticket chat */}
          {active && (
            <div className="bg-s1 border border-border rounded-2xl overflow-hidden animate-fade-up">
              {/* Header */}
              <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button onClick={() => setActive(null)} className="text-muted hover:text-p1 transition-colors">
                    <i className="ti ti-arrow-left" />
                  </button>
                  <div>
                    <div className="text-sm font-bold">{active.subject}</div>
                    <div className="text-xs text-muted font-mono">
                      Ticket #{active.id?.slice(0,8)} · {active.status}
                    </div>
                  </div>
                </div>
                {active.status === 'open' && (
                  <button onClick={() => closeTicket(active.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
                    style={{ background:'rgba(74,222,128,.08)', border:'1px solid rgba(74,222,128,.2)', color:'#4ade80' }}>
                    <i className="ti ti-check text-sm" /> Mark Resolved
                  </button>
                )}
              </div>

              {/* Messages */}
              <div ref={msgsRef} className="flex flex-col gap-4 p-5 overflow-y-auto" style={{ height:'320px', scrollbarWidth:'thin' }}>
                {loading && <div className="text-center text-muted text-xs font-mono py-4">Loading messages...</div>}
                {messages.map(m => (
                  <div key={m.id} className={`flex flex-col max-w-[75%] ${m.sender_id === userId ? 'self-end items-end' : 'self-start items-start'}`}>
                    <div className="px-4 py-2.5 rounded-2xl text-sm leading-relaxed"
                      style={m.sender_id === userId
                        ? { background:'linear-gradient(135deg,#5b3fb5,#7c5cdb)', color:'white', borderRadius:'16px 16px 4px 16px' }
                        : { background:'#141228', border:'1px solid #251f45', borderRadius:'16px 16px 16px 4px' }}>
                      {m.is_admin && <div className="text-[10px] font-bold text-p1 font-mono mb-1">ADMIN · {m.sender_name}</div>}
                      {m.content}
                    </div>
                    <div className="text-[10px] text-muted font-mono mt-1.5 px-1">
                      {m.is_admin ? `${m.sender_name} (Admin)` : m.sender_name} · {new Date(m.created_at).toLocaleTimeString('en-GB', { hour:'2-digit', minute:'2-digit' })}
                    </div>
                  </div>
                ))}
                {messages.length === 0 && !loading && (
                  <div className="text-center text-muted text-xs font-mono py-8">
                    Your ticket is open. An admin will reply soon — usually within a few hours.
                  </div>
                )}
              </div>

              {/* Reply */}
              {active.status === 'open' ? (
                <form onSubmit={sendReply} className="px-5 py-3 border-t border-border flex gap-3 items-center">
                  <input value={reply} onChange={e=>setReply(e.target.value)}
                    placeholder="Type your reply..."
                    className="flex-1 bg-bg border border-border rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-p2 transition-all"
                    style={{ fontFamily:'Outfit,sans-serif' }} />
                  <button type="submit"
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white transition-all hover:opacity-88 flex-shrink-0"
                    style={{ background:'linear-gradient(135deg,#7c5cdb,#9b7ef8)' }}>
                    <i className="ti ti-send text-sm" />
                  </button>
                </form>
              ) : (
                <div className="px-5 py-4 border-t border-border text-center text-xs text-muted font-mono">
                  This ticket is closed. Open a new one if you need further help.
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
