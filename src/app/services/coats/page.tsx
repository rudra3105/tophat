import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  title: 'Coat & Leather Cleaning DFW | Down, Wool, Leather | Top Hat Cleaners',
  description: 'Professional coat and leather cleaning in DFW with free pickup. Down, wool, cashmere, faux fur, leather jackets. Lining inspection. From $19.99. Book now.',
}

export default function CoatsPage() {
  return (
    <>
      <Navbar />
      <section style={{ background: 'var(--navy)', padding: '76px 20px 84px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 60% 50%, rgba(59,91,219,0.18) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: '3.5rem', marginBottom: 16 }}>🧥</div>
          <h1 style={{ color: 'white', marginBottom: 16, maxWidth: 600 }}>Coats, Leather &amp; Outerwear <span style={{ color: '#6B8EFF' }}>Cleaned with Care</span></h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.02rem', maxWidth: 520, marginBottom: 32, lineHeight: 1.8 }}>
            Your coats and outerwear take the most abuse — weather, daily wear, and seasonal storage. We deep-clean, condition, and return them ready for the next season.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link href="/book" className="btn-primary">📦 Book Coat Pickup</Link>
            <Link href="/pricing" className="btn-outline-white">See Pricing →</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 52 }}>
          <div>
            <div className="section-tag tag-blue"><div className="tag-line line-blue" />What We Clean</div>
            <h2 style={{ marginBottom: 20 }}>All Coat Types</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
              {[
                { e: '🧥', name: 'Short Jacket', price: 'From $14.99', note: 'Bomber, denim, casual' },
                { e: '🥼', name: 'Winter Coat', price: 'From $24.99', note: 'Full inspection of lining + buttons' },
                { e: '🧊', name: 'Down Coat / Puffer', price: 'From $29.99', note: 'Loft restored after cleaning' },
                { e: '🐑', name: 'Wool / Cashmere Coat', price: 'From $34.99', note: 'Gentle solvent clean + blocking' },
                { e: '🐄', name: 'Leather Jacket', price: 'From $39.99', note: 'Cleaned + conditioned' },
                { e: '🦊', name: 'Fur / Faux Fur Coat', price: 'From $44.99', note: 'Assessment required' },
                { e: '🏔️', name: 'Technical / Gore-Tex', price: 'From $24.99', note: 'DWR treatment available' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 16, padding: '14px 18px', background: 'var(--off-white)', borderRadius: 10, border: '1px solid var(--gray-100)', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>{item.e}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.note}</div>
                  </div>
                  <div style={{ fontFamily: 'Nunito', fontWeight: 800, color: 'var(--blue)', fontSize: '0.88rem', whiteSpace: 'nowrap' }}>{item.price}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="section-tag tag-pink"><div className="tag-line line-pink" />Our Process</div>
            <h2 style={{ marginBottom: 20 }}>Full Inspection Every Time</h2>
            {['Complete lining and pocket inspection at pickup','Fasteners, buttons, and zippers checked before cleaning','Fabric-appropriate cleaning solvent selected','Down loft fully restored in cleaning process','Leather conditioned after cleaning to prevent cracking','Pressed and returned on a heavy-duty hanger'].map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 14, alignItems: 'flex-start', fontSize: '0.88rem' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: i % 2 === 0 ? 'var(--blue-light)' : 'var(--pink-light)', color: i % 2 === 0 ? 'var(--blue)' : 'var(--pink)', fontFamily: 'Nunito', fontWeight: 900, fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{i + 1}</div>
                <span style={{ color: 'var(--text-muted)', lineHeight: 1.65, paddingTop: 4 }}>{step}</span>
              </div>
            ))}
            <div style={{ background: 'var(--blue-light)', borderRadius: 14, padding: 22, marginTop: 20 }}>
              <h4 style={{ color: 'var(--blue)', marginBottom: 8 }}>End-of-Season Storage Clean</h4>
              <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>Storing coats dirty damages fabric and sets stains permanently. We recommend cleaning before storage every year. Ask about our seasonal bundle pricing.</p>
            </div>
          </div>
        </div>
      </section>

      <div style={{ background: 'var(--navy)', padding: '52px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'white', marginBottom: 10 }}>Ready for Fresh Coats?</h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: 28 }}>Free pickup · All types accepted · Same-week return</p>
        <Link href="/book" className="btn-primary">Book Coat Pickup →</Link>
      </div>
      <Footer />
    </>
  )
}
