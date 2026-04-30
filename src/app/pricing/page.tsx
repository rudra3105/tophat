import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  title: 'Dry Cleaning Prices DFW | Top Hat Cleaners Pricing',
  description: 'Transparent dry cleaning prices in DFW. Suits from $7.99, sarees from $14.99, comforters from $24.99. Free pickup on $45+ orders. No hidden fees.',
}

const categories = [
  {
    name: 'Everyday Wear', items: [
      { name: 'Dress Shirt', price: '$3.99', note: 'Pressed & hung' },
      { name: 'Blouse', price: '$4.99', note: '' },
      { name: 'Trousers / Slacks', price: '$7.99', note: 'Creased & pressed' },
      { name: 'Jeans', price: '$8.99', note: '' },
      { name: 'T-Shirt (Dry Clean)', price: '$3.49', note: '' },
      { name: 'Skirt', price: '$6.99', note: '' },
    ]
  },
  {
    name: 'Suits & Formalwear', items: [
      { name: '2-Piece Suit', price: '$18.99', note: 'Structured & pressed' },
      { name: '3-Piece Suit', price: '$24.99', note: '' },
      { name: 'Blazer / Sport Coat', price: '$11.99', note: '' },
      { name: 'Tuxedo', price: '$29.99', note: '' },
      { name: 'Dress (Formal)', price: '$16.99', note: '' },
      { name: 'Tie', price: '$3.99', note: '' },
    ]
  },
  {
    name: 'Saree & Ethnic Wear', items: [
      { name: 'Cotton / Synthetic Saree', price: '$9.99', note: '' },
      { name: 'Silk Saree (Plain)', price: '$14.99', note: 'Solvent clean' },
      { name: 'Kanjivaram / Banarasi', price: '$19.99', note: 'Hand-finished' },
      { name: 'Embellished Saree', price: '$24.99+', note: 'Assessment required' },
      { name: 'Lehenga (3-piece)', price: '$34.99', note: '' },
      { name: 'Sherwani', price: '$29.99', note: '' },
      { name: 'Salwar Kameez', price: '$14.99', note: '' },
      { name: 'Dupatta', price: '$6.99', note: '' },
    ]
  },
  {
    name: 'Household Items', items: [
      { name: 'Twin Comforter', price: '$19.99', note: '' },
      { name: 'Full/Queen Comforter', price: '$27.99', note: '' },
      { name: 'King Comforter', price: '$34.99', note: '' },
      { name: 'Duvet Cover', price: '$14.99', note: '' },
      { name: 'Pillow (Standard)', price: '$8.99', note: '' },
      { name: 'Curtain Panel', price: '$12.99', note: 'Per panel' },
      { name: 'Tablecloth', price: '$9.99', note: '' },
      { name: 'Area Rug (per sq ft)', price: '$1.29', note: '' },
    ]
  },
  {
    name: 'Coats & Outerwear', items: [
      { name: 'Short Jacket', price: '$14.99', note: '' },
      { name: 'Winter Coat', price: '$24.99', note: 'Full inspection' },
      { name: 'Down Coat', price: '$29.99', note: '' },
      { name: 'Leather Jacket', price: '$39.99', note: '' },
      { name: 'Fur / Faux Fur Coat', price: '$44.99+', note: '' },
    ]
  },
  {
    name: 'Laundry (Wash & Fold)', items: [
      { name: 'Wash & Fold', price: '$1.29/lb', note: '10lb minimum' },
      { name: 'Wash & Hang Dry', price: '$1.49/lb', note: '' },
      { name: 'Express Wash & Fold', price: '$1.79/lb', note: 'Same day' },
    ]
  },
]

export default function PricingPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section style={{ background: 'var(--navy)', padding: '72px 20px 80px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%, rgba(59,91,219,0.2) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ color: 'white', marginBottom: 14 }}>Transparent Pricing. <span style={{ color: '#FF6EC7' }}>No Surprises.</span></h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.02rem', maxWidth: 520, margin: '0 auto 28px' }}>
            Starting prices for all services. Minimum $45 for pickup & delivery orders. Subscribe for 15% off everything.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/book" className="btn-primary">📦 Book Free Pickup</Link>
            <Link href="/subscription" className="btn-outline-white">💳 Subscribe & Save 15%</Link>
          </div>
        </div>
      </section>

      {/* Subscription callout */}
      <div style={{ background: 'var(--grad-main)', padding: '20px', textAlign: 'center' }}>
        <p style={{ color: 'white', fontWeight: 600, fontSize: '0.95rem' }}>
          💳 Subscribe for $29/month → Get <strong>15% off all prices below</strong> + unlimited free pickups + priority service
          <Link href="/subscription" style={{ color: 'white', fontWeight: 800, marginLeft: 12, textDecoration: 'underline' }}>View Plan →</Link>
        </p>
      </div>

      {/* Pricing tables */}
      <section className="section">
        <div className="container">
          {categories.map((cat, ci) => (
            <div key={ci} style={{ marginBottom: 48 }}>
              <h2 style={{ fontSize: '1.4rem', marginBottom: 20, paddingBottom: 12, borderBottom: '2px solid var(--gray-100)', display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 4, height: 24, background: ci % 2 === 0 ? 'var(--blue)' : 'var(--pink)', borderRadius: 2, flexShrink: 0 }} />
                {cat.name}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 10 }}>
                {cat.items.map((item, ii) => (
                  <div key={ii} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', background: 'var(--off-white)', borderRadius: 10, border: '1px solid var(--gray-100)' }}>
                    <div>
                      <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>{item.name}</span>
                      {item.note && <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-muted)' }}>{item.note}</span>}
                    </div>
                    <span style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: '1.05rem', color: ci % 2 === 0 ? 'var(--blue)' : 'var(--pink)', whiteSpace: 'nowrap', marginLeft: 12 }}>{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Delivery info box */}
          <div style={{ background: 'var(--blue-light)', border: '1.5px solid var(--blue)', borderRadius: 14, padding: '24px 28px', marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
            <div><strong style={{ display: 'block', marginBottom: 4, color: 'var(--blue)' }}>Pickup & Delivery</strong><span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Free on orders $45+. Subscribe for no minimum.</span></div>
            <div><strong style={{ display: 'block', marginBottom: 4, color: 'var(--blue)' }}>Rush / Same Day</strong><span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>+$10 rush fee. Submit by 10am. Call to confirm.</span></div>
            <div><strong style={{ display: 'block', marginBottom: 4, color: 'var(--blue)' }}>Subscription Discount</strong><span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>$29/month → 15% off all orders + unlimited free pickups.</span></div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div style={{ background: 'var(--navy)', padding: '52px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'white', marginBottom: 10 }}>Ready to Get Started?</h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: 28 }}>Free pickup · No minimum for first order · Same-week return</p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/book" className="btn-primary" style={{ fontSize: '1.05rem' }}>📦 Book Free Pickup Now</Link>
          <a href="tel:9725550100" className="btn-outline-white">📞 (972) 555-0100</a>
        </div>
      </div>

      <Footer />
    </>
  )
}
