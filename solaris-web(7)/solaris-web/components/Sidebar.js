'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import SolarisLogo from './SolarisLogo'

const nav = [
  { section:'Overview' },
  { href:'/dashboard',          icon:'ti-layout-dashboard', label:'Dashboard'    },
  { href:'/dashboard/licenses', icon:'ti-key',              label:'Subscriptions'},
  { href:'/dashboard/redeem',   icon:'ti-gift',             label:'Redeem Key'   },
  { section:'Account' },
  { href:'/dashboard/products', icon:'ti-shopping-bag',     label:'Shop'         },
  { href:'/dashboard/tickets',  icon:'ti-message-circle',   label:'Support'      },
  { href:'/dashboard/profile',  icon:'ti-user',             label:'Profile'      },
  { href:'/dashboard/admin',    icon:'ti-settings',         label:'Admin Panel'  },
]

export default function Sidebar() {
  const pathname = usePathname()
  const router   = useRouter()
  const supabase = createClient()

  async function logout() {
    await supabase.auth.signOut()
    router.push('/auth')
  }

  return (
    <aside style={{ width:'220px', flexShrink:0, background:'var(--s1)', borderRight:'1px solid var(--b1)', display:'flex', flexDirection:'column', zIndex:10 }}>
      {/* Logo */}
      <div style={{ padding:'20px 16px 16px', borderBottom:'1px solid var(--b1)', display:'flex', alignItems:'center', gap:'10px' }}>
        <SolarisLogo size={28} />
        <div>
          <div style={{ fontSize:'18px', fontWeight:800, letterSpacing:'.5px', color:'var(--tx)' }}>Solaris</div>
          <div style={{ fontSize:'10px', color:'var(--mu)', fontFamily:'JetBrains Mono,monospace' }}>v2.0.0</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex:1, padding:'10px 8px', overflowY:'auto' }}>
        {nav.map((item, i) => {
          if (item.section) return (
            <div key={i} style={{ fontSize:'9px', fontWeight:700, letterSpacing:'2px', color:'var(--mu)', padding:'10px 8px 5px', textTransform:'uppercase' }}>
              {item.section}
            </div>
          )
          const active = pathname === item.href
          return (
            <Link key={item.href} href={item.href} style={{
              display:'flex', alignItems:'center', gap:'9px',
              padding:'9px 10px', borderRadius:'8px',
              fontSize:'13px', fontWeight: active ? 600 : 500,
              color: active ? 'var(--p)' : 'var(--mu2)',
              background: active ? 'var(--pa)' : 'transparent',
              marginBottom:'1px', textDecoration:'none',
              transition:'.12s', position:'relative',
              borderLeft: active ? '3px solid var(--p)' : '3px solid transparent',
            }}>
              <i className={`ti ${item.icon}`} style={{ fontSize:'16px', width:'18px' }} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* User */}
      <div style={{ padding:'10px 8px', borderTop:'1px solid var(--b1)' }}>
        <button onClick={logout} style={{
          width:'100%', display:'flex', alignItems:'center', gap:'9px',
          padding:'9px 10px', borderRadius:'8px',
          background:'var(--s2)', border:'1px solid var(--b1)',
          cursor:'pointer', transition:'.12s',
        }}>
          <div style={{ width:'30px', height:'30px', borderRadius:'50%', background:'var(--p)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'11px', fontWeight:700, color:'white', flexShrink:0 }}>S</div>
          <div style={{ flex:1, textAlign:'left' }}>
            <div style={{ fontSize:'12px', fontWeight:600, color:'var(--tx)' }}>My Account</div>
            <div style={{ fontSize:'10px', color:'var(--mu)', fontFamily:'JetBrains Mono,monospace' }}>// member</div>
          </div>
          <i className="ti ti-logout" style={{ color:'var(--mu)', fontSize:'15px' }} />
        </button>
      </div>
    </aside>
  )
}
