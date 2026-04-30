import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  title: 'Dry Cleaning Service DFW | Suits, Shirts, Dresses | Top Hat Cleaners',
  description: 'Professional dry cleaning in DFW with free pickup & delivery. Suits from $18.99, dress shirts from $3.99. Expert pressing. 4.9★. Book online.',
}

export default function DryCleaning() {
  return (
    <>
      <Navbar />
      <section style={{ background: 'var(--navy)', padding: '76px 20px 84px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 50%, rgba(59,91,219,0.2) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 52, alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '3.5rem', marginBottom: 16 }}>👔</div>
            <span style={{ display: 'inline-block', background: 'var(--blue-light)', color: 'var(--blue)', fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '5px 14px', borderRadius: '50px', marginBottom: 16 }}>Dry Cleaning</span>
            <h1 style={{ color: 'white', marginBottom: 16 }}>Expert Dry Cleaning <span style={{ color: '#6B8EFF' }}>with Free Pickup</span></h1>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.02rem', lineHeight: 1.8, marginBottom: 32, maxWidth: 480 }}>
              Professional dry cleaning for suits, blazers, dress shirts, trousers, dresses, and more. Every garment individually inspected, cleaned, and hand-pressed.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Link href="/book" className="btn-primary">📦 Book Free Pickup</Link>
              <Link href="/pricing" className="btn-outline-white">View Pricing →</Link>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[['👔','Dress Shirts','From $3.99'],['🤵','2-Piece Suit','From $18.99'],['👗','Formal Dress','From $14.99'],['🧥','Blazer','From $11.99'],['👖','Trousers','From $7.99'],['👔','Tuxedo','From $29.99']].map(([emoji, name, price]) => (
              <div key={name} style={{ background: 'var(--navy-mid)', borderRadius: 12, padding: '18px 16px', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ fontSize: '1.4rem', marginBottom: 8 }}>{emoji}</div>
                <div style={{ fontWeight: 600, color: 'white', fontSize: '0.85rem', marginBottom: 4 }}>{name}</div>
                <div style={{ color: '#6B8EFF', fontFamily: 'Nunito', fontWeight: 800, fontSize: '0.82rem' }}>{price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 52, alignItems: 'start' }}>
          <div>
            <div className="section-tag tag-blue"><div className="tag-line line-blue" />Our Process</div>
            <h2 style={{ marginBottom: 20 }}>How We Clean Your Garments</h2>
            {[
              { step: 1, title: 'Pickup from Your Door', desc: 'Schedule online. Our driver arrives at your specified time and picks up your items — no need to be home.' },
              { step: 2, title: 'Individual Inspection', desc: 'Every garment is inspected for fabric type, stains, wear areas, and care label requirements before any treatment.' },
              { step: 3, title: 'Stain Pre-Treatment', desc: 'Collar stains, cuffs, oil spots, and other marks are treated individually before the main cleaning cycle.' },
              { step: 4, title: 'Solvent Dry Cleaning', desc: 'Fabric-appropriate solvent cleaning removes soil and odors without damaging delicate fibers or colors.' },
              { step: 5, title: 'Hand Pressing', desc: 'Every piece is hand-pressed with professional finishing equipment — not just machine tumbled. You\'ll notice the difference.' },
              { step: 6, title: 'Quality Check & Delivery', desc: 'Final inspection before packaging. Your garments are delivered hanging and wrapped within 48 hours.' },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: 16, marginBottom: 20, alignItems: 'flex-start' }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: i % 2 === 0 ? 'var(--blue-light)' : 'var(--pink-light)', color: i % 2 === 0 ? 'var(--blue)' : 'var(--pink)', fontFamily: 'Nunito', fontWeight: 900, fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{s.step}</div>
                <div><strong style={{ display: 'block', fontSize: '0.9rem', marginBottom: 4 }}>{s.title}</strong><span style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>{s.desc}</span></div>
              </div>
            ))}
          </div>
          <div>
            <div className="section-tag tag-pink"><div className="tag-line line-pink" />What We Accept</div>
            <h2 style={{ marginBottom: 20 }}>All Garment Types Welcome</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 28 }}>
              {['Suits (2 & 3-piece)','Blazers & Sports Coats','Dress Shirts','Trousers & Slacks','Formal Dresses','Evening Wear','Skirts','Blouses','Ties & Scarves','Tuxedos','Vests','Uniforms'].map(item => (
                <div key={item} style={{ background: 'var(--off-white)', border: '1px solid var(--gray-100)', borderLeft: '3px solid var(--blue)', padding: '10px 14px', borderRadius: '0 8px 8px 0', fontSize: '0.85rem', fontWeight: 500 }}>{item}</div>
              ))}
            </div>
            <div style={{ background: 'var(--blue-light)', borderRadius: 14, padding: 24 }}>
              <h4 style={{ color: 'var(--blue)', marginBottom: 8 }}>Not sure if we can clean it?</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 14 }}>Call or text us and we&apos;ll advise before you book.</p>
              <a href="tel:9725550100" style={{ color: 'var(--blue)', fontWeight: 700, fontSize: '0.9rem' }}>📞 (972) 555-0100 →</a>
            </div>
          </div>
        </div>
      </section>

      <div style={{ background: 'var(--grad-main)', padding: '52px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'white', marginBottom: 12 }}>Ready for Perfectly Cleaned Garments?</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 28 }}>Free pickup · Expert pressing · Same-week return</p>
        <Link href="/book" style={{ background: 'white', color: 'var(--pink)', fontFamily: 'Nunito', fontWeight: 800, fontSize: '1.05rem', padding: '15px 40px', borderRadius: '50px', display: 'inline-block' }}>Book Free Pickup →</Link>
      </div>

      <Footer />
    </>
  )
}
