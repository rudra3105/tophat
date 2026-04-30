import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  title: 'Free Dry Cleaning Pickup & Delivery DFW | Top Hat Cleaners',
  description: 'Free pickup & delivery for dry cleaning across DFW. Mon→Thu and Thu→Mon routes. $45 minimum. Book your slot in 60 seconds. 4.9★ rated.',
}

const faq = [
  { q: 'Is pickup and delivery really free?', a: 'Yes — pickup and delivery is completely free on all orders over $45. For subscription members, there is no minimum at all.' },
  { q: 'What is the minimum order for delivery?', a: 'The minimum order is $45 for pickup & delivery. Subscription members ($29/month) have no minimum order requirement.' },
  { q: 'How do I schedule a pickup?', a: 'Book online in under 60 seconds at tophatcleaners.com/book — choose your day, ZIP code, and confirm. No account needed. You can also call (972) 555-0100.' },
  { q: 'What days do you pick up?', a: 'We run Monday and Thursday pickup routes across DFW. Orders placed Monday are returned by Thursday. Thursday orders back by Monday.' },
  { q: 'Do I need to be home for pickup?', a: 'No. You can leave a bag at your door with a note — our driver will pick it up and send you a text confirmation.' },
  { q: 'How do I get same-day service?', a: 'Same-day / rush service is available for an additional $10 fee. Orders must be submitted by 10am. Call us directly to confirm availability: (972) 555-0100.' },
  { q: 'What areas do you serve?', a: 'We serve 25+ cities across DFW including Dallas, Frisco, Plano, McKinney, Flower Mound, Southlake, Coppell, Irving, Lewisville, and more. Check our coverage map on the Locations page.' },
]

export default function PickupDeliveryPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section style={{ background: 'var(--navy)', padding: '80px 20px 90px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,91,219,0.2) 0%, transparent 70%)', top: -200, left: -150, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(233,30,140,0.16) 0%, transparent 70%)', bottom: -100, right: -80, pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr 360px', gap: 56, alignItems: 'center' }}>
          <div>
            <span className="badge badge-white" style={{ marginBottom: 20, display: 'inline-flex' }}>⭐ Our Most Popular Service</span>
            <h1 style={{ color: 'white', marginBottom: 18 }}>Free Pickup &amp; Delivery — <span style={{ color: '#FF6EC7' }}>We Come to You</span></h1>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.05rem', maxWidth: 520, marginBottom: 36, lineHeight: 1.75 }}>
              Skip the trip to the dry cleaner forever. Our drivers pick up from your door, our experts clean your garments, and we deliver them back — fresh, pressed, and packaged.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 36 }}>
              <Link href="/book" className="btn-primary" style={{ fontSize: '1.05rem', padding: '16px 36px' }}>📦 Book Free Pickup</Link>
              <a href="tel:9725550100" className="btn-outline-white">📞 Call (972) 555-0100</a>
            </div>
            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
              {['Free on $45+ orders','Monday & Thursday routes','Same-week turnaround','25+ DFW cities'].map(t => (
                <span key={t} style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem' }}>✓ {t}</span>
              ))}
            </div>
          </div>

          {/* Quick Book Card */}
          <div style={{ background: 'var(--navy-mid)', borderRadius: 20, padding: 32, border: '1px solid rgba(255,255,255,0.07)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'var(--grad-main)' }} />
            <h3 style={{ color: 'white', fontFamily: 'Nunito', fontWeight: 800, fontSize: '1.1rem', marginBottom: 6 }}>Book Your Pickup</h3>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', marginBottom: 20 }}>60 seconds · No account needed</p>
            {['ZIP Code', 'Phone Number', 'Pickup Day'].map((f, i) => (
              <div key={f} style={{ marginBottom: 12 }}>
                <label className="form-label" style={{ color: 'rgba(255,255,255,0.45)' }}>{f}</label>
                {i === 2 ? (
                  <select className="form-input" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'white' }}>
                    <option>Monday</option><option>Thursday</option>
                  </select>
                ) : (
                  <input className="form-input" type={i === 1 ? 'tel' : 'text'} placeholder={i === 0 ? '75022...' : '(214) 555-0000'} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'white' }} />
                )}
              </div>
            ))}
            <Link href="/book" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: 14 }}>Schedule Pickup →</Link>
            <p style={{ textAlign: 'center', fontSize: '0.72rem', color: 'rgba(255,255,255,0.28)', marginTop: 10 }}>No charge until confirmed</p>
          </div>
        </div>
      </section>

      {/* How It Works Detailed */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-tag tag-blue" style={{ justifyContent: 'center' }}><div className="tag-line line-blue" />The Process</div>
            <h2>Exactly How Pickup &amp; Delivery Works</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
            {[
              { num: '01', title: 'Book in 60 Seconds', desc: 'Choose your ZIP code, preferred pickup day (Mon or Thu), and confirm your phone number. No account or credit card required upfront.' },
              { num: '02', title: 'Driver Arrives', desc: 'A Top Hat driver arrives at your door in your confirmed window. Leave items in a bag — no need to be home.' },
              { num: '03', title: 'Inspection & Tagging', desc: 'Every garment is inspected, photographed, tagged, and assessed for fabric type and cleaning method before any treatment begins.' },
              { num: '04', title: 'Expert Cleaning', desc: 'Our certified team cleans each garment individually using the correct method — dry clean, wet clean, or hand wash.' },
              { num: '05', title: 'Quality Check', desc: 'Every item is checked for stain removal, pressing quality, and condition before being packaged for return.' },
              { num: '06', title: 'Delivered Back', desc: "Clean garments are returned to your door, hanging and wrapped, within 48 hours. You'll get a text when they're on the way." },
            ].map((step, i) => (
              <div key={i} style={{ background: 'white', border: '1px solid var(--gray-100)', borderRadius: 16, padding: '28px 22px' }}>
                <div style={{ fontSize: '1.6rem', fontFamily: 'Nunito', fontWeight: 900, background: 'var(--grad-main)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 12 }}>{step.num}</div>
                <h3 style={{ marginBottom: 8 }}>{step.title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule + CTA */}
      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
          <div>
            <div className="section-tag tag-pink"><div className="tag-line line-pink" />Schedule</div>
            <h2 style={{ marginBottom: 24 }}>Our DFW Pickup Routes</h2>
            <div style={{ background: 'white', border: '1px solid var(--gray-100)', borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
              <div style={{ background: 'var(--grad-main)', padding: '18px 24px', color: 'white', fontFamily: 'Nunito', fontWeight: 800 }}>📅 Pickup & Delivery Schedule</div>
              {[
                { label: 'Pickup Day', val: 'Monday', deliver: 'Thursday Delivery' },
                { label: 'Pickup Day', val: 'Thursday', deliver: 'Monday Delivery' },
                { label: 'Rush / Same Day', val: '+$10 fee', deliver: 'Next-day (by 10am)' },
                { label: 'Minimum Order', val: '$45', deliver: 'Free for subscribers' },
                { label: 'Hours', val: 'Mon–Fri 7am–7pm', deliver: 'Sat 8am–5pm' },
              ].map((r, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 24px', borderBottom: '1px solid var(--gray-100)', fontSize: '0.88rem' }}>
                  <span style={{ fontWeight: 600 }}>{r.label}: <span style={{ color: 'var(--blue)', fontWeight: 700 }}>{r.val}</span></span>
                  <span style={{ color: 'var(--text-muted)' }}>{r.deliver}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="section-tag tag-blue"><div className="tag-line line-blue" />Benefits</div>
            <h2 style={{ marginBottom: 24 }}>Why Our Customers Love Delivery</h2>
            {[
              { icon: '⏱️', title: 'Save 2+ Hours a Month', desc: "No driving, no waiting, no picking up. The average customer saves over 2 hours monthly by using our pickup service." },
              { icon: '🛡️', title: 'Garment Insurance', desc: 'Every item is photographed at pickup. If anything happens during cleaning, we replace it — no questions.' },
              { icon: '📱', title: 'SMS Every Step', desc: 'You get a text when picked up, when cleaning starts, and when out for delivery. Total visibility, no surprises.' },
              { icon: '💰', title: 'No Hidden Fees', desc: 'The price you see is the price you pay. Free delivery is genuinely free — no small print surcharges.' },
            ].map((b, i) => (
              <div key={i} style={{ display: 'flex', gap: 16, marginBottom: 20, alignItems: 'flex-start' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: i % 2 === 0 ? 'var(--blue-light)' : 'var(--pink-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>{b.icon}</div>
                <div><h4 style={{ marginBottom: 4 }}>{b.title}</h4><p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{b.desc}</p></div>
              </div>
            ))}
            <Link href="/book" className="btn-primary" style={{ marginTop: 12 }}>Book My Free Pickup →</Link>
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <div style={{ background: 'var(--grad-main)', padding: '44px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'white', marginBottom: 10 }}>Ready for Your First Free Pickup?</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 28 }}>No minimum · No commitment · Cancel anytime</p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/book" className="btn-outline-white" style={{ background: 'white', color: 'var(--pink)', border: 'none', fontWeight: 800 }}>Book Pickup Now →</Link>
          <a href="tel:9725550100" className="btn-outline-white">📞 Call (972) 555-0100</a>
        </div>
      </div>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 760 }}>
          <div style={{ marginBottom: 40 }}>
            <div className="section-tag tag-blue"><div className="tag-line line-blue" />FAQ</div>
            <h2>Pickup &amp; Delivery Questions</h2>
          </div>
          {faq.map((item, i) => (
            <div key={i} style={{ borderBottom: '1px solid var(--gray-100)', padding: '20px 0' }}>
              <h4 style={{ marginBottom: 8, color: 'var(--navy)', fontSize: '0.97rem' }}>Q: {item.q}</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', paddingLeft: 0 }}>{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  )
}
