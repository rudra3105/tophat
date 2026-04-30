import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  title: 'Laundry Pickup & Delivery DFW | Wash & Fold | Top Hat Cleaners',
  description: 'Laundry wash & fold pickup service in DFW. $1.29/lb. Free pickup on $45+ orders. Sorted, washed to your preferences, folded and delivered. Book now.',
}

export default function LaundryPage() {
  return (
    <>
      <Navbar />
      <section style={{ background: 'var(--navy)', padding: '76px 20px 84px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 70% 50%, rgba(233,30,140,0.16) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: '3.5rem', marginBottom: 16 }}>👚</div>
          <h1 style={{ color: 'white', marginBottom: 16, maxWidth: 620 }}>Laundry &amp; Wash Fold — <span style={{ color: '#FF6EC7' }}>Picked Up &amp; Delivered</span></h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.02rem', maxWidth: 520, marginBottom: 32, lineHeight: 1.8 }}>
            Drop the laundry bag at your door. We sort, wash per your preferences, fold, and deliver back fresh — same week. Starting at just $1.29/lb.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 36 }}>
            <Link href="/book" className="btn-primary">📦 Book Laundry Pickup</Link>
            <Link href="/pricing" className="btn-outline-white">See Full Pricing →</Link>
          </div>
          <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
            {['$1.29/lb starting price','10lb minimum order','Your temperature & cycle preferences followed','Delivered folded or hung'].map(t => (
              <span key={t} style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem' }}>✓ {t}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 52 }}>
          <div>
            <div className="section-tag tag-pink"><div className="tag-line line-pink" />Services</div>
            <h2 style={{ marginBottom: 20 }}>Laundry Options</h2>
            {[
              { icon: '🧺', title: 'Wash & Fold', price: '$1.29/lb', desc: 'Sorted by color/fabric, washed per your temperature and cycle preferences, folded neatly.' },
              { icon: '👗', title: 'Wash & Hang Dry', price: '$1.49/lb', desc: 'For delicate items that need to air dry. Hung and returned on hangers.' },
              { icon: '⚡', title: 'Express Wash & Fold', price: '$1.79/lb', desc: 'Same-day turnaround for urgent loads. Submit by 10am. Confirm availability by calling.' },
              { icon: '👔', title: 'Press Only', price: 'From $2.49/piece', desc: 'Already clean items that just need pressing. Shirts, blouses, and casual pants.' },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: 16, padding: '20px 0', borderBottom: '1px solid var(--gray-100)', alignItems: 'flex-start' }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: i % 2 === 0 ? 'var(--pink-light)' : 'var(--blue-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>{s.icon}</div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <strong style={{ fontSize: '0.95rem' }}>{s.title}</strong>
                    <span style={{ fontFamily: 'Nunito', fontWeight: 800, color: 'var(--pink)', fontSize: '0.9rem' }}>{s.price}</span>
                  </div>
                  <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div>
            <div className="section-tag tag-blue"><div className="tag-line line-blue" />Your Preferences</div>
            <h2 style={{ marginBottom: 20 }}>We Wash Your Way</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 24, fontSize: '0.95rem' }}>Tell us your preferences when you book and we follow them every time:</p>
            {[
              { title: 'Water Temperature', options: 'Cold / Warm / Hot' },
              { title: 'Cycle Type', options: 'Delicate / Normal / Heavy Duty' },
              { title: 'Detergent', options: 'Regular / Hypoallergenic / Fragrance-free' },
              { title: 'Softener', options: 'With / Without / Dryer sheets' },
              { title: 'Folding Style', options: 'Standard fold / Roll fold / Hang on hangers' },
              { title: 'Sorting', options: 'By color / By owner / Separate delicates' },
            ].map((p, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--gray-100)', fontSize: '0.87rem' }}>
                <span style={{ fontWeight: 600 }}>{p.title}</span>
                <span style={{ color: 'var(--text-muted)' }}>{p.options}</span>
              </div>
            ))}
            <div style={{ background: 'var(--pink-light)', borderRadius: 12, padding: 20, marginTop: 24 }}>
              <p style={{ fontSize: '0.85rem', color: 'var(--pink)', fontWeight: 600, marginBottom: 6 }}>🔒 Your preferences are saved</p>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Once you set your preferences, we remember them for every future order. No need to repeat yourself.</p>
            </div>
          </div>
        </div>
      </section>

      <div style={{ background: 'var(--grad-main)', padding: '52px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'white', marginBottom: 10 }}>Never Do Laundry Again</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 28 }}>From $1.29/lb · Free pickup on $45+ · Back same week</p>
        <Link href="/book" style={{ background: 'white', color: 'var(--pink)', fontFamily: 'Nunito', fontWeight: 800, fontSize: '1.05rem', padding: '15px 40px', borderRadius: '50px', display: 'inline-block' }}>Book Laundry Pickup →</Link>
      </div>

      <Footer />
    </>
  )
}
