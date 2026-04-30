import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  title: 'Uniform & Workwear Cleaning DFW | Corporate Accounts | Top Hat Cleaners',
  description: 'Medical scrubs, chef coats, corporate uniforms, and workwear dry cleaning in DFW. Bulk orders, weekly routes, and monthly billing available. Free pickup.',
}

export default function UniformsPage() {
  return (
    <>
      <Navbar />
      <section style={{ background: 'var(--navy)', padding: '76px 20px 84px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(59,91,219,0.2) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 52, alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '3.5rem', marginBottom: 16 }}>🎽</div>
            <h1 style={{ color: 'white', marginBottom: 16 }}>Uniform &amp; Workwear <span style={{ color: '#6B8EFF' }}>Cleaning for DFW Businesses</span></h1>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.02rem', maxWidth: 480, marginBottom: 32, lineHeight: 1.8 }}>
              Medical scrubs, chef coats, corporate dress codes, and team uniforms. We offer weekly routes, bulk pricing, and consolidated monthly billing for businesses of all sizes.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <a href="tel:9725550100" className="btn-primary">📞 Call for Business Quote</a>
              <Link href="/contact" className="btn-outline-white">Email Us →</Link>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
            {[
              { icon: '🏥', title: 'Medical & Scrubs', desc: 'Scrubs, lab coats, surgical wear. Infection-control protocols available.' },
              { icon: '👨‍🍳', title: 'Chef Coats & Kitchen', desc: 'Grease, sauce, and food stains removed. Weekly or bi-weekly routes.' },
              { icon: '💼', title: 'Corporate Uniforms', desc: 'Blazers, polo shirts, trousers. Brand standards maintained.' },
              { icon: '🏨', title: 'Hospitality & Hotels', desc: 'Front desk, housekeeping, and restaurant team uniforms.' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 16, padding: '16px 20px', background: 'var(--navy-mid)', borderRadius: 12, border: '1px solid rgba(255,255,255,0.07)', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>{item.icon}</span>
                <div><strong style={{ display: 'block', color: 'white', fontSize: '0.9rem', marginBottom: 4 }}>{item.title}</strong><span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>{item.desc}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 52 }}>
          <div>
            <div className="section-tag tag-blue"><div className="tag-line line-blue" />Business Benefits</div>
            <h2 style={{ marginBottom: 20 }}>Built for Businesses</h2>
            {[
              { icon: '📅', title: 'Weekly Route Scheduling', desc: 'Set a recurring weekly or bi-weekly pickup schedule. We come to your location consistently.' },
              { icon: '💰', title: 'Volume Pricing', desc: 'The more you clean, the less you pay per piece. Custom pricing for businesses processing 20+ items/week.' },
              { icon: '🧾', title: 'Monthly Consolidated Billing', desc: 'One invoice per month covering all orders. Net-30 terms available for established accounts.' },
              { icon: '👤', title: 'Dedicated Account Manager', desc: 'A single point of contact for scheduling, questions, and any issues.' },
            ].map((b, i) => (
              <div key={i} style={{ display: 'flex', gap: 16, marginBottom: 20, alignItems: 'flex-start' }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, background: i % 2 === 0 ? 'var(--blue-light)' : 'var(--pink-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>{b.icon}</div>
                <div><h4 style={{ marginBottom: 6, fontSize: '0.95rem' }}>{b.title}</h4><p style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>{b.desc}</p></div>
              </div>
            ))}
          </div>
          <div style={{ background: 'var(--off-white)', borderRadius: 20, padding: 32, border: '1px solid var(--gray-100)' }}>
            <h3 style={{ marginBottom: 8 }}>Get a Custom Business Quote</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 24 }}>Tell us your team size and frequency and we&apos;ll build a custom plan.</p>
            {['Business Name', 'Contact Name', 'Phone / Email', 'Est. Items Per Week'].map((f, i) => (
              <div key={f} style={{ marginBottom: 12 }}>
                <label className="form-label">{f}</label>
                <input className="form-input" placeholder={f} />
              </div>
            ))}
            <a href="tel:9725550100" className="btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: 14, marginTop: 8 }}>📞 Call for Fastest Response</a>
            <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 10 }}>Or email hello@tophatcleaners.com</p>
          </div>
        </div>
      </section>

      <div style={{ background: 'var(--navy)', padding: '52px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'white', marginBottom: 10 }}>Ready to Set Up a Business Account?</h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: 28 }}>Weekly routes · Volume pricing · Monthly billing · DFW-wide coverage</p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="tel:9725550100" className="btn-primary">📞 Call (972) 555-0100</a>
          <Link href="/contact" className="btn-outline-white">Send Us a Message →</Link>
        </div>
      </div>
      <Footer />
    </>
  )
}
