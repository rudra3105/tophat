import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  title: 'Wedding Gown Cleaning & Preservation DFW | Top Hat Cleaners',
  description: 'Professional wedding gown cleaning and museum-quality preservation in DFW. Free pickup. Expert hand-finishing. Archival boxing. From $199. Book now.',
}

export default function WeddingGownPage() {
  return (
    <>
      <Navbar />
      <section style={{ background: 'var(--navy)', padding: '80px 20px 90px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%, rgba(233,30,140,0.18) 0%, transparent 60%), radial-gradient(ellipse at 80% 100%, rgba(59,91,219,0.12) 0%, transparent 50%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 700, margin: '0 auto' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: 16 }}>👰</div>
          <span style={{ display: 'inline-block', background: 'rgba(233,30,140,0.15)', border: '1px solid rgba(233,30,140,0.3)', color: '#FF8FD4', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '5px 14px', borderRadius: '50px', marginBottom: 18 }}>Wedding Gown Specialists</span>
          <h1 style={{ color: 'white', marginBottom: 16 }}>Wedding Gown Cleaning &amp; <span style={{ color: '#FF6EC7' }}>Preservation</span></h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.02rem', marginBottom: 32, lineHeight: 1.8 }}>
            Your wedding gown deserves the very best care. Our specialists hand-clean and museum-quality preserve your gown — so it stays beautiful for decades, or for the next generation.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/book" className="btn-primary">📦 Book Gown Pickup</Link>
            <a href="tel:9725550100" className="btn-outline-white">📞 Speak to a Specialist</a>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-tag tag-pink" style={{ justifyContent: 'center' }}><div className="tag-line line-pink" />Packages</div>
            <h2>Wedding Gown Service Packages</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, maxWidth: 900, margin: '0 auto' }}>
            {[
              { name: 'Clean Only', price: '$199', desc: 'Professional hand-cleaning, stain treatment, hand-pressing, and packaging on a dress form.', features: ['Pre-treatment inspection','Full hand-cleaning','Stain removal','Hand-pressed & shaped','Returned in garment bag'] },
              { name: 'Clean & Preserve', price: '$299', highlight: true, desc: 'Everything in Clean Only, plus museum-quality preservation boxing with acid-free materials.', features: ['Everything in Clean Only','Acid-free tissue wrapping','Archival preservation box','Sealed for long-term storage','Preservation certificate'] },
              { name: 'Heirloom Box', price: '$399', desc: 'Our most comprehensive package — cleaning, preservation, and display-quality heirloom chest.', features: ['Everything in Clean & Preserve','Cedar-lined heirloom chest','White glove inspection','Personalized care card','20-year guarantee'] },
            ].map((pkg, i) => (
              <div key={i} style={{ background: i === 1 ? 'var(--navy)' : 'white', border: `2px solid ${i === 1 ? 'var(--pink)' : 'var(--gray-100)'}`, borderRadius: 20, padding: '32px 24px', position: 'relative', transform: i === 1 ? 'scale(1.04)' : 'none', boxShadow: i === 1 ? '0 12px 48px rgba(233,30,140,0.25)' : 'none' }}>
                {i === 1 && <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: 'var(--grad-pink)', color: 'white', fontFamily: 'Nunito', fontWeight: 800, fontSize: '0.7rem', padding: '4px 14px', borderRadius: '50px', whiteSpace: 'nowrap' }}>⭐ MOST POPULAR</div>}
                <div style={{ fontSize: '0.78rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: i === 1 ? '#E91E8C' : 'var(--text-muted)', marginBottom: 8 }}>{pkg.name}</div>
                <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: '2.4rem', color: i === 1 ? 'white' : 'var(--text)', marginBottom: 12, lineHeight: 1 }}>{pkg.price}</div>
                <p style={{ fontSize: '0.83rem', color: i === 1 ? 'rgba(255,255,255,0.6)' : 'var(--text-muted)', marginBottom: 20, lineHeight: 1.65 }}>{pkg.desc}</p>
                {pkg.features.map(f => (
                  <div key={f} style={{ display: 'flex', gap: 8, marginBottom: 8, fontSize: '0.83rem', color: i === 1 ? 'rgba(255,255,255,0.75)' : 'var(--text)' }}>
                    <span style={{ color: i === 1 ? '#E91E8C' : 'var(--pink)', fontWeight: 700, flexShrink: 0 }}>✓</span> {f}
                  </div>
                ))}
                <Link href="/book" style={{ display: 'block', textAlign: 'center', marginTop: 24, padding: '13px', borderRadius: '50px', fontFamily: 'Nunito', fontWeight: 800, fontSize: '0.9rem', background: i === 1 ? 'var(--grad-pink)' : 'transparent', color: i === 1 ? 'white' : 'var(--pink)', border: i === 1 ? 'none' : '1.5px solid var(--pink)', boxShadow: i === 1 ? 'var(--shadow-pink)' : 'none' }}>Select {pkg.name} →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 52 }}>
          <div>
            <div className="section-tag tag-blue"><div className="tag-line line-blue" />Our Process</div>
            <h2 style={{ marginBottom: 20 }}>How We Care for Your Gown</h2>
            {['Free white-glove pickup from your door','Detailed inspection — every bead, seam, and stain documented','Custom pre-treatment for food, champagne, makeup, and grass stains','Full solvent or wet-clean depending on fabric','Expert hand-pressing on a professional dress form','Preservation packaging in acid-free materials','Delivered back in archival box or garment bag'].map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 12, alignItems: 'flex-start', fontSize: '0.88rem' }}>
                <span style={{ color: 'var(--pink)', fontWeight: 900, flexShrink: 0 }}>{i + 1}.</span>
                <span style={{ color: 'var(--text-muted)' }}>{step}</span>
              </div>
            ))}
          </div>
          <div>
            <div style={{ background: 'var(--pink-light)', borderRadius: 16, padding: 28, marginBottom: 20 }}>
              <h4 style={{ color: 'var(--pink)', marginBottom: 10 }}>⏰ When to Clean Your Gown</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>Ideally within 2–4 weeks after your wedding while stains are still fresh. Food and champagne stains oxidize over time and become much harder to remove. The sooner, the better.</p>
            </div>
            <div style={{ background: 'var(--off-white)', borderRadius: 16, padding: 28 }}>
              <h4 style={{ marginBottom: 10 }}>What About Embellishments?</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: 14 }}>Beading, sequins, lace overlays, and embroidered gowns are handled by our specialists. We call you before cleaning any heavily embellished piece to confirm the approach.</p>
              <a href="tel:9725550100" style={{ color: 'var(--blue)', fontWeight: 700, fontSize: '0.88rem' }}>📞 Call to discuss your gown →</a>
            </div>
          </div>
        </div>
      </section>

      <div style={{ background: 'var(--navy)', padding: '52px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'white', marginBottom: 12 }}>Preserve Your Most Important Dress</h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: 28 }}>Free pickup · Expert specialists · Packages from $199</p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/book" className="btn-primary">Book Gown Pickup →</Link>
          <a href="tel:9725550100" className="btn-outline-white">📞 Speak to a Specialist</a>
        </div>
      </div>
      <Footer />
    </>
  )
}
