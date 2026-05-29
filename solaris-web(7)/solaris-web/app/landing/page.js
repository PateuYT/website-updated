import Link from 'next/link'
import SolarisLogo from '@/components/SolarisLogo'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg text-white" style={{ fontFamily:'Outfit,sans-serif' }}>

      {/* Ambient orbs */}
      <div className="fixed w-[600px] h-[600px] rounded-full pointer-events-none z-0"
        style={{ background:'radial-gradient(circle,rgba(124,92,219,.12) 0%,transparent 65%)', top:'-200px', right:'-150px' }} />
      <div className="fixed w-[400px] h-[400px] rounded-full pointer-events-none z-0"
        style={{ background:'radial-gradient(circle,rgba(91,63,181,.09) 0%,transparent 65%)', bottom:'-100px', left:'-100px' }} />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 h-16 border-b border-border"
        style={{ background:'rgba(7,6,15,.85)', backdropFilter:'blur(20px)' }}>
        <div className="flex items-center gap-3">
          <SolarisLogo size={32} />
          <span className="text-xl font-black tracking-wide"
            style={{ background:'linear-gradient(135deg,#e0d4ff,#9b7ef8)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
            Solaris
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/auth"
            className="px-4 py-2 rounded-xl text-sm font-semibold text-muted2 border border-border hover:border-border2 hover:text-p1 transition-all"
            style={{ background:'#141228' }}>
            Sign In
          </Link>
          <Link href="/auth"
            className="px-4 py-2 rounded-xl text-sm font-bold text-white transition-all hover:opacity-88"
            style={{ background:'linear-gradient(135deg,#7c5cdb,#9b7ef8)' }}>
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 pt-36 pb-24 px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border text-xs font-mono text-p1 mb-8"
          style={{ background:'rgba(155,126,248,.08)' }}>
          <i className="ti ti-planet text-sm" />
          Trusted by 500+ players worldwide
        </div>

        <h1 className="text-6xl font-black tracking-tight mb-6 leading-tight"
          style={{ background:'linear-gradient(135deg,#fff 0%,#e0d4ff 40%,#9b7ef8 100%)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
          Your unfair<br/>advantage<br/>starts here.
        </h1>

        <p className="text-lg text-muted2 max-w-xl mx-auto mb-10 leading-relaxed" style={{ fontFamily:'JetBrains Mono,monospace', fontSize:'14px' }}>
          Premium game menus built for performance, stealth, and reliability.
          Keys delivered within hours. 24/7 admin support included.
        </p>

        <div className="flex items-center justify-center gap-4 mb-20">
          <Link href="/auth"
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white transition-all hover:opacity-88 hover:-translate-y-0.5"
            style={{ background:'linear-gradient(135deg,#7c5cdb,#9b7ef8)', boxShadow:'0 8px 30px rgba(124,92,219,.35)' }}>
            <i className="ti ti-shopping-bag" /> Browse Products
          </Link>
          <Link href="/auth"
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold transition-all hover:border-border2 hover:text-p1"
            style={{ background:'#141228', border:'1px solid #251f45', color:'#9088b8' }}>
            <i className="ti ti-key" /> Redeem Key
          </Link>
        </div>

        {/* Stats bar */}
        <div className="flex items-center justify-center gap-12 text-center">
          {[['500+','Players served'],['99.9%','Uptime'],['1-12h','Key delivery'],['24/7','Support']].map(([v,l]) => (
            <div key={l}>
              <div className="text-3xl font-black text-p1">{v}</div>
              <div className="text-xs text-muted2 font-mono mt-1">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 px-8 pb-24 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-xs tracking-widest text-muted font-mono uppercase mb-3">why solaris</div>
          <h2 className="text-3xl font-black">Everything you need,<br/>nothing you don't.</h2>
        </div>

        <div className="grid grid-cols-3 gap-5">
          {[
            ['ti-shield-lock','Undetected & Safe','Regular updates keep our tools ahead of anti-cheat patches. We monitor game updates daily so you never have to worry.'],
            ['ti-bolt','Instant Delivery','Keys land in your Discord DMs within 1–12 hours of payment confirmation. No waiting, no hassle.'],
            ['ti-headset','Real Human Support','Open a ticket and talk directly with our admin team. No bots, no scripts — real answers from real people.'],
            ['ti-refresh','Always Updated','Every product gets patched after game updates. Your subscription covers all future versions automatically.'],
            ['ti-device-desktop','HWID Protection','Your key is locked to your hardware fingerprint for maximum security. One reset available per license on request.'],
            ['ti-star','Flexible Plans','Try before you commit with 7-day plans, or save big with lifetime access. Something for every budget.'],
          ].map(([icon,title,desc]) => (
            <div key={title} className="rounded-2xl p-6 border border-border transition-all hover:border-border2 hover:-translate-y-0.5"
              style={{ background:'#0e0c1a' }}>
              <i className={`ti ${icon} text-2xl text-p2 mb-4 block`} />
              <div className="text-sm font-bold mb-2">{title}</div>
              <div className="text-xs text-muted2 leading-relaxed" style={{ fontFamily:'JetBrains Mono,monospace' }}>{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Products preview */}
      <section className="relative z-10 px-8 pb-24 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-xs tracking-widest text-muted font-mono uppercase mb-3">our products</div>
          <h2 className="text-3xl font-black">Built for serious players.</h2>
        </div>

        <div className="grid grid-cols-2 gap-5">
          {[
            ['Warzone Menu Pro','Full-featured game menu with all modules. The most complete tool we offer.','$9.99','$24.99','$59.99',true],
            ['Aim Tool v3','Advanced aim assistance with smooth, natural movement that stays under the radar.','$7.99','$19.99','$49.99',false],
            ['ESP Suite','See everything — players, items, distances, health. Full ESP with skeleton rendering.','$6.99','$17.99','$44.99',false],
            ['Full Bundle','All three products in one license. The smartest buy if you want the complete package.','$19.99','$49.99','$99.99',true],
          ].map(([name,desc,p7,p31,pl,popular]) => (
            <div key={name} className="rounded-2xl p-6 border transition-all hover:-translate-y-0.5 relative overflow-hidden"
              style={{ background:'#0e0c1a', borderColor: popular ? 'rgba(155,126,248,.3)' : '#251f45' }}>
              {popular && (
                <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full text-[9px] font-bold font-mono tracking-widest"
                  style={{ background:'rgba(155,126,248,.15)', border:'1px solid rgba(155,126,248,.3)', color:'#b69fff' }}>
                  POPULAR
                </div>
              )}
              <div className="text-base font-bold mb-2">{name}</div>
              <div className="text-xs text-muted2 font-mono mb-5 leading-relaxed">{desc}</div>
              <div className="flex gap-2 mb-4">
                {[[p7,'7 days'],[p31,'31 days'],[pl,'lifetime']].map(([price,dur]) => (
                  <div key={dur} className="flex-1 rounded-xl py-2 text-center border border-border" style={{ background:'#141228' }}>
                    <div className="text-[9px] text-muted font-mono uppercase tracking-wide mb-1">{dur}</div>
                    <div className="text-sm font-extrabold text-p1">{price}</div>
                  </div>
                ))}
              </div>
              <Link href="/auth"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-bold text-sm text-white transition-all hover:opacity-88"
                style={{ background:'linear-gradient(135deg,#5b3fb5,#7c5cdb)' }}>
                <i className="ti ti-shopping-cart" /> Purchase
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 px-8 pb-28 text-center max-w-2xl mx-auto">
        <div className="rounded-2xl p-12 border border-border"
          style={{ background:'linear-gradient(135deg,rgba(92,63,181,.15),rgba(155,126,248,.08))' }}>
          <h2 className="text-3xl font-black mb-4">Ready to get started?</h2>
          <p className="text-sm text-muted2 font-mono mb-8 leading-relaxed">
            Create your account, browse products, and get your key delivered fast.
            Join hundreds of players already using Solaris.
          </p>
          <Link href="/auth"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-white transition-all hover:opacity-88"
            style={{ background:'linear-gradient(135deg,#7c5cdb,#9b7ef8)', boxShadow:'0 8px 30px rgba(124,92,219,.3)' }}>
            <i className="ti ti-rocket" /> Create Free Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border px-8 py-8 text-center text-xs text-muted font-mono">
        <div className="flex items-center justify-center gap-2 mb-3">
          <SolarisLogo size={20} />
          <span className="text-p2 font-bold">Solaris</span>
        </div>
        © 2026 Solaris · solarischeats.dev · All rights reserved
      </footer>

    </div>
  )
}
