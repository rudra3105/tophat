import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  title: 'Clothing Alterations DFW | Hemming, Tailoring, Repairs | Top Hat Cleaners',
  description: 'Professional clothing alterations in DFW. Hemming, taking in, letting out, zipper repair. In-house tailors. Free pickup & delivery. From $12.',
}

export default function AlterationsPage() {
  return (
    <>
      <Navbar />
      <section style={{ background: 'var(--navy)', padding: '76px 20px 84px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 50%, rgba(59,91,219,0.18) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 52, alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '3.5rem', marginBottom: 16 }}>✂️</div>
            <span style={{ display: 'inline-block', background: 'var(--blue-light)', color: 'var(--blue)', fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '5px 14px', borderRadius: '50px', marginBottom: 16 }}>Alterations & Tailoring</span>
            <h1 style={{ color: 'white', marginBottom: 16 }}>Expert Alterations — <span style={{ color: '#6B8EFF' }}>Picked Up &amp; Delivered</span></h1>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.02rem', maxWidth: 480, marginBottom: 32, lineHeight: 1.8 }}>
              Our in-house tailors handle hemming, taking in, letting out, zipper replacements, and more. Combine with dry cleaning in one pickup for maximum convenience.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Link href="/book" className="btn-primary">📦 Book Alterations Pickup</Link>
              <a href="tel:9725550100" className="btn-outline-white">📞 Get a Quote</a>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 10 }}>
            {[
              { name: 'Trouser / Skirt Hem', price: 'From $12' },
              { name: 'Jacket / Coat Hem', price: 'From $18' },
              { name: 'Take In / Let Out (top)', price: 'From $20' },
              { name: 'Take In / Let Out (waist)', price: 'From $18' },
              { name: 'Zipper Replacement', price: 'From $15' },
              { name: 'Sleeve Shortening', price: 'From $20' },
              { name: 'Bridesmaid / Prom Dress', price: 'From $45' },
              { name: 'Custom Tailoring', price: 'Quote required' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 18px', background: 'var(--navy-mid)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.06)', fontSize: '0.88rem' }}>
                <span style={{ color: 'rgba(255,255,255,0.8)' }}>{item.name}</span>
                <span style={{ color: '#6B8EFF', fontFamily: 'Nunito', fontWeight: 800 }}>{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 52 }}>
          <div>
            <div className="section-tag tag-pink"><div className="tag-line line-pink" />What We Alter</div>
            <h2 style={{ marginBottom: 20 }}>All Garment Types</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {['Trousers & Jeans','Suits & Blazers','Dresses & Gowns','Skirts','Shirts & Blouses','Coats & Jackets','Uniforms','Ethnic Wear','Bridesmaids Dresses','Prom Dresses','Leather Jackets','Children\'s Clothing'].map(item => (
                <div key={item} style={{ background: 'var(--off-white)', border: '1px solid var(--gray-100)', borderLeft: '3px solid var(--pink)', padding: '10px 14px', borderRadius: '0 8px 8px 0', fontSize: '0.85rem', fontWeight: 500 }}>{item}</div>
              ))}
            </div>
          </div>
          <div>
            <div className="section-tag tag-blue"><div className="tag-line line-blue" />Combine & Save</div>
            <h2 style={{ marginBottom: 16 }}>Combine with Dry Cleaning</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 20, fontSize: '0.95rem', lineHeight: 1.75 }}>The smartest way to use our service: drop off garments that need both alterations and cleaning in the same bag. We handle both in one pickup, saving you time and a trip.</p>
            <div style={{ background: 'var(--blue-light)', borderRadius: 14, padding: 22, marginBottom: 20 }}>
              <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--blue)', marginBottom: 8 }}>Example order:</p>
              <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>Suit dry cleaned + trousers hemmed + shirt pressed = one pickup, one delivery, one invoice.</p>
            </div>
            <div style={{ background: 'var(--pink-light)', borderRadius: 14, padding: 22 }}>
              <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--pink)', marginBottom: 8 }}>Turnaround time:</p>
              <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>Simple alterations: 3–5 business days. Complex tailoring or gowns: 7–10 days. Rush available — call to confirm.</p>
            </div>
          </div>
        </div>
      </section>

      <div style={{ background: 'var(--grad-main)', padding: '52px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'white', marginBottom: 10 }}>Perfect Fit, Delivered to Your Door</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 28 }}>Free pickup · In-house tailors · Combine with cleaning</p>
        <Link href="/book" style={{ background: 'white', color: 'var(--pink)', fontFamily: 'Nunito', fontWeight: 800, fontSize: '1.05rem', padding: '15px 40px', borderRadius: '50px', display: 'inline-block' }}>Book Alterations Pickup →</Link>
      </div>
      <Footer />
    </>
  )
}
