import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  title: 'Same Day Dry Cleaning DFW | Express Service | Top Hat Cleaners',
  description: 'Same-day and next-day dry cleaning in DFW. Rush service for suits, shirts & ethnic wear. Submit by 10am. +$10 rush fee. Call to confirm availability.',
}

export default function SameDayPage() {
  return (
    <>
      <Navbar />
      <section style={{ background: 'var(--navy)', padding: '80px 20px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50%, rgba(233,30,140,0.18) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: '3rem', marginBottom: 16 }}>⚡</div>
          <h1 style={{ color: 'white', marginBottom: 16 }}>Same Day &amp; <span style={{ color: '#FF6EC7' }}>Express</span> Dry Cleaning</h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', maxWidth: 520, margin: '0 auto 32px', fontSize: '1.02rem' }}>
            Need it back today or tomorrow? Our express service ensures your garments are cleaned and returned fast — perfect for last-minute events, travel, or emergencies.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="tel:9725550100" className="btn-primary" style={{ fontSize: '1.05rem' }}>📞 Call to Book Rush Service</a>
            <Link href="/book" className="btn-outline-white">Book Online →</Link>
          </div>
        </div>
      </section>

      {/* Key info */}
      <div style={{ background: 'white', borderBottom: '1px solid var(--gray-100)', padding: '20px' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20, textAlign: 'center' }}>
          {[
            { icon: '⏰', title: 'Submit by 10am', desc: 'For same-day service' },
            { icon: '💰', title: '+$10 Rush Fee', desc: 'Applied per order' },
            { icon: '📞', title: 'Call First', desc: 'Confirm availability' },
            { icon: '🚚', title: 'Free Delivery', desc: 'On rush orders too' },
          ].map((item, i) => (
            <div key={i} style={{ padding: '8px 0' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: 8 }}>{item.icon}</div>
              <strong style={{ display: 'block', marginBottom: 4 }}>{item.title}</strong>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{item.desc}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          <h2 style={{ marginBottom: 32 }}>How Same-Day Service Works</h2>
          {[
            { step: '01', title: 'Call us before 10am', desc: 'Call (972) 555-0100 to confirm same-day availability in your area. Rush slots are limited and offered first-come, first-served.' },
            { step: '02', title: 'We pick up from your door', desc: 'A driver is dispatched to your address as quickly as possible. Leave your items ready in a bag.' },
            { step: '03', title: 'Express processing', desc: 'Your garments go to the front of the queue. Our team processes them immediately upon arrival at our facility.' },
            { step: '04', title: 'Delivered same day or next morning', desc: 'Cleaned, pressed, and packaged items returned to your door same day (before 7pm) or next morning.' },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', gap: 24, marginBottom: 28, alignItems: 'flex-start' }}>
              <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: '2rem', color: 'var(--pink)', opacity: 0.3, lineHeight: 1, minWidth: 56 }}>{s.step}</div>
              <div><h3 style={{ marginBottom: 8 }}>{s.title}</h3><p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{s.desc}</p></div>
            </div>
          ))}
          <div style={{ marginTop: 36, textAlign: 'center' }}>
            <a href="tel:9725550100" className="btn-primary" style={{ fontSize: '1.05rem' }}>📞 Call to Book Express Now</a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
