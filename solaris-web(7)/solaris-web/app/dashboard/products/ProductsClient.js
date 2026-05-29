'use client'
import { useState } from 'react'
import { Tag } from '@/components/Card'

export default function ProductsClient({ products }) {
  const [modal, setModal]   = useState(null)
  const [sel, setSel]       = useState({})
  const [copied, setCopied] = useState('')

  function selectDur(pid, dur, price) { setSel(s => ({ ...s, [pid]: { dur, price } })) }

  function openModal(p) {
    const s = sel[p.id] || { dur:'31day', price: p.price_31day }
    setModal({ p, ...s })
  }

  async function copy(text, key) {
    await navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(''), 1500)
  }

  const durLabel = { '7day':'7 Days', '31day':'31 Days', 'lifetime':'Lifetime' }

  const s = (pid, dur) => ({
    flex:1, borderRadius:'8px', padding:'8px 4px', textAlign:'center',
    cursor:'pointer', transition:'.12s', border:'1px solid var(--b1)',
    background: sel[pid]?.dur === dur ? 'var(--pa)' : 'var(--s2)',
    borderColor: sel[pid]?.dur === dur ? 'var(--b2)' : 'var(--b1)',
  })

  return (
    <div className="animate-fade-up">
      <p style={{ fontSize:'12px', color:'var(--mu2)', fontFamily:'JetBrains Mono,monospace', marginBottom:'16px', lineHeight:1.7, maxWidth:'480px' }}>
        Select a plan and click Purchase to see payment instructions. After paying, open a ticket and your key will be sent to your Discord DM within 1–12 hours.
      </p>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:'12px' }}>
        {products.map(p => (
          <div key={p.id} style={{ background:'var(--s1)', border:`1px solid ${p.id%2===1?'var(--b2)':'var(--b1)'}`, borderRadius:'12px', padding:'18px', position:'relative', overflow:'hidden', transition:'.12s' }}>
            {p.id%2===1 && (
              <div style={{ position:'absolute', top:'12px', right:'12px', background:'var(--pa)', border:'1px solid var(--b2)', color:'var(--p)', fontSize:'9px', fontFamily:'JetBrains Mono,monospace', padding:'2px 8px', borderRadius:'6px', letterSpacing:'1px', fontWeight:700 }}>POPULAR</div>
            )}
            <div style={{ fontSize:'15px', fontWeight:700, marginBottom:'5px' }}>{p.name}</div>
            <div style={{ fontSize:'11px', color:'var(--mu2)', fontFamily:'JetBrains Mono,monospace', lineHeight:1.6, marginBottom:'14px' }}>{p.description || 'Premium game tool with regular updates.'}</div>
            <div style={{ display:'flex', gap:'6px', marginBottom:'12px' }}>
              {[['7day',p.price_7day,'7d'],['31day',p.price_31day,'31d'],['lifetime',p.price_lifetime,'∞']].map(([dur,price,lbl]) => (
                <div key={dur} onClick={() => selectDur(p.id,dur,price)} style={s(p.id,dur)}>
                  <div style={{ fontSize:'9px', color:'var(--mu)', fontFamily:'JetBrains Mono,monospace', letterSpacing:'.5px', marginBottom:'3px', textTransform:'uppercase' }}>{lbl}</div>
                  <div style={{ fontSize:'13px', fontWeight:800, color:'var(--p)' }}>${price}</div>
                </div>
              ))}
            </div>
            <button onClick={() => openModal(p)}
              style={{ width:'100%', padding:'9px', borderRadius:'8px', background:'var(--p)', color:'white', border:'none', fontSize:'12px', fontWeight:700, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:'6px', transition:'.12s', fontFamily:'Inter,sans-serif' }}>
              <i className="ti ti-shopping-cart" /> Purchase
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modal && (
        <div onClick={e => e.target===e.currentTarget && setModal(null)}
          style={{ position:'fixed', inset:0, background:'rgba(15,14,23,.88)', zIndex:50, display:'flex', alignItems:'center', justifyContent:'center', backdropFilter:'blur(8px)' }}>
          <div className="animate-fade-up" style={{ width:'460px', maxWidth:'95vw', background:'var(--s1)', border:'1px solid var(--b2)', borderRadius:'14px', padding:'28px', position:'relative' }}>
            <button onClick={() => setModal(null)}
              style={{ position:'absolute', top:'14px', right:'14px', width:'28px', height:'28px', borderRadius:'7px', background:'var(--s2)', border:'1px solid var(--b1)', cursor:'pointer', color:'var(--mu)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'14px' }}>
              <i className="ti ti-x" />
            </button>
            <div style={{ fontSize:'18px', fontWeight:800, marginBottom:'3px' }}>{modal.p.name}</div>
            <div style={{ fontSize:'11px', color:'var(--mu2)', fontFamily:'JetBrains Mono,monospace', marginBottom:'20px' }}>
              {durLabel[modal.dur]} · ${modal.price} — pay using one of the methods below
            </div>

            <div style={{ display:'flex', flexDirection:'column', gap:'10px', marginBottom:'16px' }}>
              {/* PayPal */}
              <PayMethod icon="ti-brand-paypal" iconColor="#009cde" iconBg="rgba(0,112,186,.12)" name="PayPal" tag="// instant · recommended">
                <CopyRow value={process.env.NEXT_PUBLIC_PAYPAL_LINK || 'paypal.me/yourusername'} copyKey="paypal" copied={copied} onCopy={copy} />
              </PayMethod>
              {/* Bank */}
              <PayMethod icon="ti-building-bank" iconColor="#22c55e" iconBg="rgba(34,197,94,.1)" name="Bank Transfer" tag="// 1-24h processing">
                <div style={{ background:'rgba(15,14,23,.7)', border:'1px solid var(--b1)', borderRadius:'8px', padding:'10px 12px', fontFamily:'JetBrains Mono,monospace', fontSize:'12px' }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'4px' }}>
                    <span style={{ color:'var(--mu2)', fontSize:'10px' }}>IBAN</span>
                    <button onClick={() => copy(process.env.NEXT_PUBLIC_BANK_IBAN||'','iban')} style={{ background:'none', border:'none', cursor:'pointer', color: copied==='iban'?'var(--ok)':'var(--mu)', fontSize:'14px' }}>
                      <i className={`ti ${copied==='iban'?'ti-check':'ti-copy'}`} />
                    </button>
                  </div>
                  <div style={{ color:'var(--p)', letterSpacing:'1px' }}>{process.env.NEXT_PUBLIC_BANK_IBAN || 'RO49 AAAA 0000 0000 0000 0000'}</div>
                  <div style={{ color:'var(--mu)', fontSize:'11px', marginTop:'3px' }}>{process.env.NEXT_PUBLIC_BANK_NAME} · {process.env.NEXT_PUBLIC_BANK_DETAILS}</div>
                </div>
              </PayMethod>
            </div>

            <div style={{ background:'rgba(155,126,248,.06)', border:'1px solid rgba(155,126,248,.15)', borderRadius:'10px', padding:'13px', fontSize:'12px', fontFamily:'JetBrains Mono,monospace', lineHeight:1.8, color:'var(--mu2)' }}>
              <span style={{ color:'var(--p)', fontWeight:700 }}>📌 After paying:</span> open a Support ticket with your payment screenshot.<br/>
              Reference: <span style={{ color:'var(--tx)', fontWeight:700 }}>SOLARIS · {modal.p.name} · {modal.dur}</span><br/>
              Key delivered within <span style={{ color:'white', fontWeight:700 }}>1–12 hours</span> via Discord DM.
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function PayMethod({ icon, iconColor, iconBg, name, tag, children }) {
  return (
    <div style={{ background:'var(--s2)', border:'1px solid var(--b1)', borderRadius:'10px', padding:'14px' }}>
      <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'10px' }}>
        <div style={{ width:'34px', height:'34px', borderRadius:'8px', background:iconBg, color:iconColor, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'17px', flexShrink:0 }}>
          <i className={`ti ${icon}`} />
        </div>
        <div>
          <div style={{ fontSize:'13px', fontWeight:700 }}>{name}</div>
          <div style={{ fontSize:'10px', color:'var(--mu)', fontFamily:'JetBrains Mono,monospace', marginTop:'1px' }}>{tag}</div>
        </div>
      </div>
      {children}
    </div>
  )
}

function CopyRow({ value, copyKey, copied, onCopy }) {
  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', background:'rgba(15,14,23,.7)', border:'1px solid var(--b1)', borderRadius:'8px', padding:'9px 12px', fontFamily:'JetBrains Mono,monospace', fontSize:'12px' }}>
      <span style={{ color:'var(--p)' }}>{value}</span>
      <button onClick={() => onCopy(value, copyKey)} style={{ background:'none', border:'none', cursor:'pointer', color: copied===copyKey ? 'var(--ok)' : 'var(--mu)', fontSize:'15px', marginLeft:'8px' }}>
        <i className={`ti ${copied===copyKey ? 'ti-check' : 'ti-copy'}`} />
      </button>
    </div>
  )
}
