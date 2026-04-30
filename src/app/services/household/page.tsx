import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  title: 'Comforter & Household Cleaning DFW | Pickup & Delivery | Top Hat Cleaners',
  description: 'Comforters, duvets, curtains, pillows, and rugs cleaned with free pickup in DFW. King comforter from $34.99. Same-week return. Book online.',
}

export default function HouseholdPage() {
  return (
    <>
      <Navbar />
      <section style={{ background: 'var(--navy)', padding: '76px 20px 84px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 40% 50%, rgba(59,91,219,0.18) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: '3.5rem', marginBottom: 16 }}>🛏️</div>
          <h1 style={{ color: 'white', marginBottom: 16, maxWidth: 620 }}>Household &amp; Bedding Cleaning — <span style={{ color: '#6B8EFF' }}>Free Pickup DFW</span></h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.02rem', maxWidth: 520, marginBottom: 32, lineHeight: 1.8 }}>
            Comforters, duvets, pillows, curtains, and rugs. We handle oversized and bulky household items that won&apos;t fit in your home washer — all with free pickup and delivery.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link href="/book" className="btn-primary">📦 Book Household Pickup</Link>
            <Link href="/pricing" className="btn-outline-white">See Pricing →</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginBottom: 52 }}>
            {[
              { e: '🛏️', name: 'Twin Comforter', price: '$19.99' },
              { e: '🛏️', name: 'Full/Queen Comforter', price: '$27.99' },
              { e: '🛏️', name: 'King Comforter', price: '$34.99' },
              { e: '🛋️', name: 'Duvet Cover', price: '$14.99' },
              { e: '🪶', name: 'Standard Pillow', price: '$8.99' },
              { e: '🪟', name: 'Curtain Panel', price: '$12.99' },
              { e: '🪴', name: 'Tablecloth', price: '$9.99' },
              { e: '🧶', name: 'Area Rug (per sq ft)', price: '$1.29' },
              { e: '🛁', name: 'Shower Curtain', price: '$7.99' },
              { e: '🛏️', name: 'Mattress Pad', price: '$24.99' },
            ].map((item, i) => (
              <div key={i} style={{ background: 'var(--off-white)', border: '1px solid var(--gray-100)', borderRadius: 14, padding: '20px 16px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', marginBottom: 10 }}>{item.e}</div>
                <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>{item.name}</div>
                <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: '1.2rem', color: 'var(--blue)' }}>{item.price}</div>
              </div>
            ))}
          </div>

          <div style={{ background: 'var(--blue-light)', borderRadius: 16, padding: '32px 36px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, alignItems: 'center' }}>
            <div>
              <h3 style={{ marginBottom: 12 }}>Can&apos;t Fit It in Your Washer?</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: 20, fontSize: '0.9rem', lineHeight: 1.7 }}>
                King comforters, oversized pillows, and large area rugs require commercial machines. We have them. Schedule a pickup and we handle everything — no need to drive to a laundromat.
              </p>
              <Link href="/book" className="btn-blue">Book Pickup →</Link>
            </div>
            <div>
              {['Free pickup for orders $45+','King, queen, and california king accepted','Organic/eco cleaning available on request','Dried at correct temperature to prevent shrink','Returned packaged and ready to use'].map(f => (
                <div key={f} style={{ display: 'flex', gap: 10, marginBottom: 10, fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--blue)', fontWeight: 700, flexShrink: 0 }}>✓</span> {f}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div style={{ background: 'var(--navy)', padding: '52px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'white', marginBottom: 10 }}>Fresh Bedding, Delivered Back to You</h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: 28 }}>Free pickup · Same-week return · All sizes accepted</p>
        <Link href="/book" className="btn-primary">Book Household Pickup →</Link>
      </div>
      <Footer />
    </>
  )
}
