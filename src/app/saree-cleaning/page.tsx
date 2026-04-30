import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  title: 'Saree Dry Cleaning DFW | Indian Ethnic Wear Specialists | Top Hat Cleaners',
  description: 'Saree dry cleaning & Indian ethnic wear care in DFW. Silk, Kanjivaram, Banarasi, lehengas, sherwanis. In-house specialists, never outsourced. Free pickup.',
}

const schemaFaq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Can you clean silk sarees?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. We specialize in all silk varieties including Kanjivaram, Banarasi, Mysore silk, and Dharmavaram. Each silk is treated with solvent dry cleaning and hand-finished.' } },
    { '@type': 'Question', name: 'How long does saree cleaning take?', acceptedAnswer: { '@type': 'Answer', text: 'Standard sarees take 2–3 business days. Heavily embellished pieces with zari, mirror work, or dense embroidery may require 5–7 days.' } },
    { '@type': 'Question', name: 'Do you clean lehengas and sherwanis?', acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. We clean all Indian ethnic wear including lehengas, sherwanis, salwar kameez, anarkali suits, and fusion pieces.' } },
  ],
}

export default function SareeCleaningPage() {
  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFaq) }} />

      {/* Hero */}
      <section style={{ background: 'var(--navy)', padding: '80px 20px 90px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 20% 50%, rgba(233,30,140,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(59,91,219,0.15) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 720, margin: '0 auto' }}>
          <div style={{ fontSize: '3rem', marginBottom: 16 }}>🥻</div>
          <span className="badge badge-white" style={{ marginBottom: 20, display: 'inline-flex' }}>🔥 Ethnic Wear Specialists</span>
          <h1 style={{ color: 'white', marginBottom: 18 }}>Saree &amp; Indian Ethnic Wear <span style={{ color: '#FF6EC7' }}>Dry Cleaning</span> in DFW</h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.05rem', marginBottom: 36, maxWidth: 580, margin: '0 auto 36px' }}>
            In-house specialists trained for silk sarees, Kanjivaram, Banarasi, lehengas, and sherwanis. We never outsource your precious ethnic wear — ever.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/book" className="btn-primary" style={{ fontSize: '1.05rem' }}>📦 Schedule Saree Pickup</Link>
            <a href="tel:9725550100" className="btn-outline-white">📞 Call Us First</a>
          </div>
        </div>
      </section>

      {/* Trust row */}
      <div style={{ background: 'white', borderBottom: '1px solid var(--gray-100)', padding: '20px', display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap' }}>
        {['✅ Never outsourced','🤝 7+ years ethnic wear care','🥻 All silk types accepted','📞 Fabric consultation call included'].map(t => (
          <span key={t} style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)' }}>{t}</span>
        ))}
      </div>

      {/* Types */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'start' }}>
            <div>
              <div className="section-tag tag-pink"><div className="tag-line line-pink" />Garment Types</div>
              <h2 style={{ marginBottom: 16 }}>Every Type of Ethnic Wear, Handled with Expertise</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: 28 }}>
                Our team has trained specifically on the care requirements of Indian subcontinent textiles — fabrics, weaves, embellishments, and finishing methods that most dry cleaners aren&apos;t equipped to handle.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 28 }}>
                {['Silk Sarees','Kanjivaram','Banarasi','Mysore Silk','Georgette','Chiffon','Net Sarees','Lehengas','Sherwanis','Salwar Kameez','Anarkali Suits','Fusion Wear','Dupatta','Blouses','Kurta Sets','Wedding Lehenga'].map(item => (
                  <div key={item} style={{ background: 'var(--off-white)', border: '1px solid var(--gray-100)', borderLeft: '3px solid var(--pink)', padding: '10px 14px', borderRadius: '0 8px 8px 0', fontSize: '0.86rem', fontWeight: 500 }}>{item}</div>
                ))}
              </div>
              <Link href="/book" className="btn-primary">Schedule Pickup for Ethnic Wear →</Link>
            </div>

            {/* Process */}
            <div style={{ background: 'var(--off-white)', borderRadius: 20, padding: 32, border: '1px solid var(--gray-100)' }}>
              <h3 style={{ fontFamily: 'Nunito', fontWeight: 800, marginBottom: 24, fontSize: '1.05rem' }}>Our Saree Care Process</h3>
              {[
                { num: 1, title: 'Pickup & Inspection', desc: 'We photograph every saree at pickup. Fabric type, embellishment, pallu, and border condition all documented.' },
                { num: 2, title: 'Fabric-Specific Consultation', desc: 'For high-value or heavily embellished pieces, we call you before cleaning to confirm the method.' },
                { num: 3, title: 'Spot & Stain Pre-Treatment', desc: 'Food, sweat, makeup, and oil stains identified and pre-treated with fabric-safe solutions.' },
                { num: 4, title: 'Method-Correct Cleaning', desc: 'Silk gets solvent dry clean. Heavy zari is hand-finished. We never use a one-size-fits-all machine wash.' },
                { num: 5, title: 'Hand-Finishing & Folding', desc: 'Sarees are hand-finished, pleated, and returned traditionally folded or on a padded hanger per your preference.' },
              ].map((step, i) => (
                <div key={i} style={{ display: 'flex', gap: 16, marginBottom: 20, alignItems: 'flex-start' }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--grad-pink)', color: 'white', fontFamily: 'Nunito', fontWeight: 900, fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: 'var(--shadow-pink)' }}>{step.num}</div>
                  <div><strong style={{ display: 'block', fontSize: '0.9rem', marginBottom: 4 }}>{step.title}</strong><span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{step.desc}</span></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <div className="section-tag tag-blue" style={{ justifyContent: 'center' }}><div className="tag-line line-blue" />Pricing</div>
            <h2>Saree & Ethnic Wear Pricing</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: 8 }}>Transparent pricing. No hidden charges for embellishments.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16, maxWidth: 900, margin: '0 auto' }}>
            {[
              { name: 'Cotton / Synthetic Saree', price: '$9.99', note: 'Standard dry clean' },
              { name: 'Silk Saree (Plain)', price: '$14.99', note: 'Solvent clean + press' },
              { name: 'Kanjivaram / Banarasi', price: '$19.99', note: 'Hand-finished' },
              { name: 'Embellished Saree (Zari/Mirror)', price: '$24.99+', note: 'Assessment required' },
              { name: 'Lehenga (3-piece)', price: '$34.99', note: 'Full set clean' },
              { name: 'Sherwani', price: '$29.99', note: 'Full suit clean' },
            ].map((p, i) => (
              <div key={i} style={{ background: 'white', border: '1px solid var(--gray-100)', borderRadius: 14, padding: '22px 18px', textAlign: 'center' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text)', fontWeight: 600, marginBottom: 8 }}>{p.name}</div>
                <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: '1.8rem', background: 'var(--grad-main)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{p.price}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 4 }}>{p.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--navy)', padding: '72px 20px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>🥻</div>
          <h2 style={{ color: 'white', marginBottom: 14 }}>Trust Your Sarees to Specialists</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: 32 }}>
            Free pickup across DFW. We call before cleaning any high-value or embellished piece.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/book" className="btn-primary">Schedule Saree Pickup →</Link>
            <a href="tel:9725550100" className="btn-outline-white">📞 Talk to a Specialist</a>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.82rem', marginTop: 16 }}>
            Also serving: <Link href="/dry-cleaning-frisco-tx" style={{ color: 'rgba(255,255,255,0.5)' }}>Frisco</Link> · <Link href="/dry-cleaning-coppell-tx" style={{ color: 'rgba(255,255,255,0.5)' }}>Coppell</Link> · <Link href="/dry-cleaning-flower-mound-tx" style={{ color: 'rgba(255,255,255,0.5)' }}>Flower Mound</Link> · <Link href="/dry-cleaning-plano-tx" style={{ color: 'rgba(255,255,255,0.5)' }}>Plano</Link>
          </p>
        </div>
      </section>

      <Footer />
    </>
  )
}
