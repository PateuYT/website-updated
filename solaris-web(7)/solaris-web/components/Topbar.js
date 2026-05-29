'use client'
import { usePathname } from 'next/navigation'

const config = {
  '/dashboard':          { title:'User',  span:'Panel',   sub:'Welcome back!' },
  '/dashboard/licenses': { title:'User',  span:'Subscriptions', sub:'Your active licenses.' },
  '/dashboard/redeem':   { title:'User',  span:'Redeem',  sub:'Activate your license key.' },
  '/dashboard/products': { title:'User',  span:'Shop',    sub:'Browse our products.' },
  '/dashboard/tickets':  { title:'User',  span:'Support', sub:'Get help from our team.' },
  '/dashboard/profile':  { title:'User',  span:'Profile', sub:'Manage your account.' },
  '/dashboard/admin':    { title:'Admin', span:'Panel',   sub:'Staff administration.' },
}

export default function Topbar({ username }) {
  const pathname = usePathname()
  const c = config[pathname] || config['/dashboard']

  return (
    <header style={{ height:'54px', flexShrink:0, background:'var(--s1)', borderBottom:'1px solid var(--b1)', padding:'0 24px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
      <div>
        <div style={{ fontSize:'20px', fontWeight:800, color:'var(--tx)', lineHeight:1 }}>
          {c.title} <span style={{ color:'var(--p)' }}>{c.span}</span>
        </div>
        <div style={{ fontSize:'11px', color:'var(--mu2)', marginTop:'2px' }}>{c.sub}</div>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
        <div style={{ display:'flex', alignItems:'center', gap:'5px', padding:'6px 12px', borderRadius:'8px', background:'var(--s2)', border:'1px solid var(--b1)', fontSize:'11px', color:'var(--mu2)', fontWeight:500 }}>
          <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:'var(--ok)', display:'inline-block' }} className="pulse-dot" />
          Online
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:'5px', padding:'6px 12px', borderRadius:'8px', background:'var(--s2)', border:'1px solid var(--b1)', fontSize:'11px', color:'var(--mu2)' }}>
          <i className="ti ti-user" style={{ fontSize:'14px', color:'var(--p)' }} />
          {username}
        </div>
      </div>
    </header>
  )
}
