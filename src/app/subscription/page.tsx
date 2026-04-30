import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  title: 'Monthly Dry Cleaning Subscription DFW | $29/month | Top Hat Cleaners',
  description: 'Subscribe for $29/month and get unlimited free pickups, 15% off all orders, and priority service. The smartest way to manage dry cleaning in DFW.',
}

export default function SubscriptionPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section style={{ background: 'var(--navy)', padding: '80px 20px 90px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50%, rgba(233,30,140,0.18) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(233,30,140,0.15)', border: '1px solid rgba(233,30,140,0.35)', color: '#FF8FD4', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '6px 16px', borderRadius: '50px', marginBottom: 20 }}>
            💳 Monthly Plan
          </div>
          <h1 style={{ color: 'white', marginBottom: 14 }}>The Smarter Way to <span style={{ color: '#FF6EC7' }}>Manage Your Wardrobe</span></h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 520, margin: '0 auto 12px', fontSize: '1.02rem' }}>
            Most DFW families spend $60–$90/month on dry cleaning. Our $29 subscription cuts costs, adds free pickups, and guarantees priority service.
          </p>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', marginBottom: 40 }}>Cancel anytime. No long-term commitment.</p>
          <Link href="/book?plan=subscription" className="btn-primary" style={{ fontSize: '1.1rem', padding: '17px 44px', boxShadow: '0 8px 40px rgba(233,30,140,0.4)' }}>
            Start My Subscription →
          </Link>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.78rem', marginTop: 12 }}>No charge until first pickup · Cancel anytime</p>
        </div>
      </section>

      {/* Plan cards */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, maxWidth: 960, margin: '0 auto' }}>

            {/* Pay as you go */}
            <div style={{ background: 'white', border: '1.5px solid var(--gray-100)', borderRadius: 20, padding: '32px 24px' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8 }}>Pay As You Go</div>
              <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: '2.2rem', color: 'var(--text)', marginBottom: 4 }}>$0<span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-muted)' }}>/month</span></div>
              <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', marginBottom: 24 }}>No subscription needed</p>
              {['Dry cleaning & laundry services','Free delivery on $45+ orders','Standard 48-hr turnaround','Regular scheduling'].map(f => (
                <div key={f} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10, fontSize: '0.85rem', color: 'var(--text)' }}>
                  <span style={{ color: 'var(--gray-300)', flexShrink: 0, marginTop: 1 }}>○</span> {f}
                </div>
              ))}
              <Link href="/book" style={{ display: 'block', textAlign: 'center', padding: '12px', border: '1.5px solid var(--gray-100)', borderRadius: '50px', fontFamily: 'Nunito', fontWeight: 700, color: 'var(--text)', marginTop: 24, fontSize: '0.9rem', transition: 'all 0.2s' }}>Book Without Plan →</Link>
            </div>

            {/* Subscription — featured */}
            <div style={{ background: 'var(--navy)', border: '2px solid var(--pink)', borderRadius: 20, padding: '32px 24px', position: 'relative', transform: 'scale(1.04)', boxShadow: '0 12px 48px rgba(233,30,140,0.25)' }}>
              <div style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)', background: 'var(--grad-pink)', color: 'white', fontFamily: 'Nunito', fontWeight: 800, fontSize: '0.72rem', padding: '5px 16px', borderRadius: '50px', whiteSpace: 'nowrap', boxShadow: 'var(--shadow-pink)' }}>⭐ MOST POPULAR</div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#E91E8C', marginBottom: 8 }}>Top Hat Monthly</div>
              <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: '2.8rem', color: 'white', marginBottom: 4 }}>$29<span style={{ fontSize: '1rem', fontWeight: 400, color: 'rgba(255,255,255,0.5)' }}>/month</span></div>
              <p style={{ fontSize: '0.83rem', color: 'rgba(255,255,255,0.5)', marginBottom: 24 }}>Per household · Cancel anytime</p>
              {[
                'Unlimited free pickups',
                '15% off ALL cleaning orders',
                'Priority 48-hour turnaround',
                'No minimum order requirement',
                'Dedicated customer phone line',
                'Monthly itemized statement',
                'Saree & ethnic wear included',
                'Same-day rush at reduced fee',
              ].map(f => (
                <div key={f} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10, fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)' }}>
                  <span style={{ color: '#E91E8C', flexShrink: 0, marginTop: 1, fontWeight: 700 }}>✓</span> {f}
                </div>
              ))}
              <Link href="/book?plan=subscription" className="btn-primary" style={{ display: 'block', textAlign: 'center', marginTop: 24, padding: '14px', justifyContent: 'center', width: '100%' }}>Start Subscription →</Link>
              <p style={{ textAlign: 'center', fontSize: '0.7rem', color: 'rgba(255,255,255,0.28)', marginTop: 10 }}>No charge until first pickup</p>
            </div>

            {/* Business */}
            <div style={{ background: 'white', border: '1.5px solid var(--gray-100)', borderRadius: 20, padding: '32px 24px' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--blue)', marginBottom: 8 }}>Business / Volume</div>
              <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: '2.2rem', color: 'var(--text)', marginBottom: 4 }}>Custom</div>
              <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', marginBottom: 24 }}>For teams, hotels & restaurants</p>
              {['Everything in Monthly plan','Volume pricing on all orders','Weekly route scheduling','Dedicated account manager','Monthly consolidated billing','Net-30 invoicing available'].map(f => (
                <div key={f} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10, fontSize: '0.85rem', color: 'var(--text)' }}>
                  <span style={{ color: 'var(--blue)', flexShrink: 0, marginTop: 1, fontWeight: 700 }}>✓</span> {f}
                </div>
              ))}
              <a href="tel:9725550100" style={{ display: 'block', textAlign: 'center', padding: '12px', border: '1.5px solid var(--blue)', borderRadius: '50px', fontFamily: 'Nunito', fontWeight: 700, color: 'var(--blue)', marginTop: 24, fontSize: '0.9rem', transition: 'all 0.2s' }}>📞 Call for Pricing →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Savings calculator */}
      <section className="section">
        <div className="container" style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <div className="section-tag tag-pink" style={{ justifyContent: 'center' }}><div className="tag-line line-pink" />Savings Calculator</div>
          <h2 style={{ marginBottom: 12 }}>How Much Will You Save?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 36 }}>Based on average DFW customer spending</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 32 }}>
            {[
              { label: 'Without Subscription', val: '$75', sub: 'avg/month', color: 'var(--text-muted)', bg: 'var(--off-white)' },
              { label: 'With Subscription', val: '$65', sub: 'avg/month (incl. $29 plan)', color: 'var(--blue)', bg: 'var(--blue-light)' },
              { label: 'Average Savings', val: '$120', sub: 'per year', color: 'var(--pink)', bg: 'var(--pink-light)' },
            ].map((s, i) => (
              <div key={i} style={{ background: s.bg, borderRadius: 14, padding: '24px 16px' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>{s.label}</div>
                <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: '2.4rem', color: s.color, lineHeight: 1 }}>{s.val}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 6 }}>{s.sub}</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 28 }}>*Based on average 4–6 dry cleaning orders/month. Savings include 15% discount and free delivery value.</p>
          <Link href="/book?plan=subscription" className="btn-primary" style={{ fontSize: '1.05rem' }}>Start My Subscription — $29/month →</Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 720 }}>
          <div style={{ marginBottom: 40 }}>
            <div className="section-tag tag-blue"><div className="tag-line line-blue" />Subscription FAQ</div>
            <h2>Common Questions</h2>
          </div>
          {[
            { q: 'When does billing start?', a: 'Your first charge is processed after your first pickup is completed — not at signup. You pay nothing until your first order.' },
            { q: 'Can I cancel anytime?', a: 'Yes. Cancel before your next billing date and you will not be charged again. No cancellation fee, no minimum period.' },
            { q: 'Is there still a minimum order?', a: 'No minimum for subscribers. Non-subscribers have a $45 minimum for pickup & delivery orders.' },
            { q: 'Does the 15% discount apply to sarees and ethnic wear?', a: 'Yes. The 15% discount applies to every service including sarees, wedding gowns, comforters — everything.' },
            { q: 'Can I use the subscription for my business?', a: 'The $29 plan is designed for households. For businesses, hotels, or restaurants with volume needs, call us for a custom business account.' },
            { q: 'How do I manage or pause my subscription?', a: 'Call or text us at (972) 555-0100 or email hello@tophatcleaners.com. We can pause, adjust, or cancel your plan instantly.' },
          ].map((item, i) => (
            <div key={i} style={{ borderBottom: '1px solid var(--gray-100)', padding: '18px 0' }}>
              <h4 style={{ marginBottom: 8, fontSize: '0.95rem' }}>{item.q}</h4>
              <p style={{ fontSize: '0.87rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div style={{ background: 'var(--navy)', padding: '60px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'white', marginBottom: 10 }}>Ready to Save & Simplify?</h2>
        <p style={{ color: 'rgba(255,255,255,0.55)', marginBottom: 28 }}>Join 3,100+ DFW subscribers. No charge until your first pickup.</p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/book?plan=subscription" className="btn-primary" style={{ fontSize: '1.05rem' }}>Start Subscription — $29/month</Link>
          <a href="tel:9725550100" className="btn-outline-white">📞 Questions? Call Us</a>
        </div>
      </div>

      <Footer />
    </>
  )
}
