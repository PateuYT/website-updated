export default function Card({ children, className = '', style = {}, hover = true }) {
  return (
    <div
      className={className}
      style={{
        background: 'var(--s1)',
        border: '1px solid var(--b1)',
        borderRadius: '12px',
        padding: '18px',
        transition: hover ? '.12s' : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

export function CardLabel({ icon, children }) {
  return (
    <div style={{ fontSize:'10px', fontWeight:700, letterSpacing:'1.5px', color:'var(--mu)', textTransform:'uppercase', fontFamily:'JetBrains Mono,monospace', marginBottom:'10px', display:'flex', alignItems:'center', gap:'6px' }}>
      {icon && <i className={`ti ${icon}`} style={{ fontSize:'14px' }} />}
      {children}
    </div>
  )
}

export function Tag({ type = 'default', children }) {
  const styles = {
    active:  { bg:'rgba(34,197,94,.1)',    color:'#22c55e', border:'rgba(34,197,94,.2)'   },
    lifetime:{ bg:'rgba(155,126,248,.12)', color:'#9b7ef8', border:'rgba(155,126,248,.25)'},
    expired: { bg:'rgba(239,68,68,.08)',   color:'#ef4444', border:'rgba(239,68,68,.15)'  },
    open:    { bg:'rgba(96,165,250,.08)',  color:'#60a5fa', border:'rgba(96,165,250,.2)'  },
    closed:  { bg:'rgba(34,197,94,.08)',   color:'#22c55e', border:'rgba(34,197,94,.2)'   },
    pending: { bg:'rgba(245,158,11,.08)',  color:'#f59e0b', border:'rgba(245,158,11,.2)'  },
    default: { bg:'rgba(155,126,248,.12)', color:'#9b7ef8', border:'rgba(155,126,248,.25)'},
  }
  const s = styles[type] || styles.default
  return (
    <span style={{
      padding:'3px 9px', borderRadius:'6px',
      fontSize:'10px', fontWeight:700, letterSpacing:'.5px',
      fontFamily:'JetBrains Mono,monospace', textTransform:'uppercase',
      background:s.bg, color:s.color, border:`1px solid ${s.border}`,
    }}>
      {children}
    </span>
  )
}

export function Btn({ children, variant = 'primary', onClick, disabled, style = {}, type = 'button' }) {
  const base = { padding:'9px 16px', borderRadius:'8px', fontSize:'12px', fontWeight:600, cursor:'pointer', border:'none', transition:'.12s', display:'inline-flex', alignItems:'center', gap:'6px', fontFamily:'Inter,sans-serif', ...style }
  const variants = {
    primary: { background:'var(--p)', color:'white' },
    outline: { background:'transparent', border:'1px solid var(--b2)', color:'var(--p)' },
    danger:  { background:'rgba(239,68,68,.1)', border:'1px solid rgba(239,68,68,.2)', color:'var(--er)' },
    success: { background:'rgba(34,197,94,.1)', border:'1px solid rgba(34,197,94,.2)', color:'var(--ok)' },
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled}
      style={{ ...base, ...variants[variant], opacity: disabled ? .5 : 1 }}>
      {children}
    </button>
  )
}

export function Field({ label, children }) {
  return (
    <div style={{ marginBottom:'12px' }}>
      <label style={{ display:'block', fontSize:'10px', fontWeight:700, letterSpacing:'1.5px', color:'var(--mu)', textTransform:'uppercase', fontFamily:'JetBrains Mono,monospace', marginBottom:'5px' }}>
        {label}
      </label>
      {children}
    </div>
  )
}

export function Input({ ...props }) {
  return (
    <input
      {...props}
      style={{
        width:'100%', background:'var(--s2)', border:'1px solid var(--b1)',
        borderRadius:'8px', padding:'9px 12px', color:'var(--tx)',
        fontSize:'13px', outline:'none', fontFamily:'Inter,sans-serif',
        transition:'.12s', ...props.style,
      }}
      onFocus={e => e.target.style.borderColor='var(--p)'}
      onBlur={e => e.target.style.borderColor='var(--b1)'}
    />
  )
}
