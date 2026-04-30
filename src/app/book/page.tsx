'use client'
import { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export default function BookPage() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ zip: '', day: '', phone: '', name: '', email: '', services: [] as string[] })
  const [submitted, setSubmitted] = useState(false)

  const services = ['Dry Cleaning','Laundry & Wash Fold','Saree / Ethnic Wear','Household Items','Wedding Gown','Coats & Leather','Alterations','Same Day Rush']

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Connect to backend API / Twilio SMS
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40, background: 'var(--off-white)' }}>
          <div style={{ background: 'white', borderRadius: 20, padding: '56px 48px', textAlign: 'center', maxWidth: 500, boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ fontSize: '4rem', marginBottom: 20 }}>✅</div>
            <h2 style={{ marginBottom: 12 }}>Pickup Confirmed!</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 28 }}>
              We&apos;ll send a confirmation text to <strong>{form.phone}</strong> shortly. Your driver will arrive on <strong>{form.day}</strong>.
            </p>
            <div style={{ background: 'var(--blue-light)', borderRadius: 12, padding: 20, marginBottom: 28, textAlign: 'left' }}>
              <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--blue)', marginBottom: 8 }}>What happens next:</p>
              <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                1. SMS confirmation within 5 minutes<br />
                2. Driver arrives on your chosen day<br />
                3. We clean your items with care<br />
                4. Delivery back to your door within 48 hrs
              </p>
            </div>
            <Link href="/" style={{ color: 'var(--pink)', fontWeight: 700, fontSize: '0.9rem' }}>← Back to Home</Link>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <div style={{ background: 'var(--off-white)', minHeight: '80vh', padding: '60px 20px' }}>
        <div style={{ maxWidth: 620, margin: '0 auto' }}>
          {/* Progress */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 40 }}>
            {[1,2,3].map(s => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: step >= s ? 'var(--grad-pink)' : 'var(--gray-100)', color: step >= s ? 'white' : 'var(--gray-300)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: '0.9rem', boxShadow: step >= s ? 'var(--shadow-pink)' : 'none', transition: 'all 0.3s' }}>{s}</div>
                <span style={{ fontSize: '0.78rem', color: step >= s ? 'var(--text)' : 'var(--gray-300)', fontWeight: step >= s ? 600 : 400 }}>
                  {s === 1 ? 'Location' : s === 2 ? 'Services' : 'Confirm'}
                </span>
                {s < 3 && <div style={{ width: 32, height: 2, background: step > s ? 'var(--pink)' : 'var(--gray-100)', borderRadius: 2 }} />}
              </div>
            ))}
          </div>

          <div style={{ background: 'white', borderRadius: 20, padding: 40, boxShadow: 'var(--shadow-md)' }}>
            {step === 1 && (
              <div>
                <h2 style={{ marginBottom: 6 }}>Where should we pick up?</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: 28, fontSize: '0.9rem' }}>Free pickup · No minimum order for first booking</p>
                <div style={{ marginBottom: 16 }}>
                  <label className="form-label">ZIP Code *</label>
                  <input className="form-input" value={form.zip} onChange={e => setForm({...form, zip: e.target.value})} placeholder="e.g. 75022" />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label className="form-label">Preferred Pickup Day *</label>
                  <select className="form-input" value={form.day} onChange={e => setForm({...form, day: e.target.value})}>
                    <option value="">Choose a day</option>
                    <option>Monday</option><option>Tuesday</option><option>Wednesday</option>
                    <option>Thursday</option><option>Friday</option><option>Saturday</option>
                  </select>
                </div>
                <div style={{ marginBottom: 28 }}>
                  <label className="form-label">Phone Number *</label>
                  <input className="form-input" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} type="tel" placeholder="(214) 555-0000" />
                </div>
                <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: 15 }} onClick={() => form.zip && form.day && form.phone && setStep(2)}>
                  Next: Choose Services →
                </button>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 style={{ marginBottom: 6 }}>What needs cleaning?</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: 28, fontSize: '0.9rem' }}>Select all that apply</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 28 }}>
                  {services.map(s => {
                    const selected = form.services.includes(s)
                    return (
                      <div key={s} onClick={() => setForm({...form, services: selected ? form.services.filter(x => x !== s) : [...form.services, s]})} style={{ padding: '14px 16px', border: `2px solid ${selected ? 'var(--blue)' : 'var(--gray-100)'}`, borderRadius: 10, cursor: 'pointer', background: selected ? 'var(--blue-light)' : 'white', transition: 'all 0.2s', fontSize: '0.88rem', fontWeight: selected ? 700 : 400, color: selected ? 'var(--blue)' : 'var(--text)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ width: 18, height: 18, borderRadius: 4, border: `2px solid ${selected ? 'var(--blue)' : 'var(--gray-300)'}`, background: selected ? 'var(--blue)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '0.65rem', color: 'white' }}>{selected && '✓'}</span>
                        {s}
                      </div>
                    )
                  })}
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <button className="btn-outline" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep(1)}>← Back</button>
                  <button className="btn-primary" style={{ flex: 2, justifyContent: 'center' }} onClick={() => setStep(3)}>Next: Confirm →</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <form onSubmit={handleSubmit}>
                <h2 style={{ marginBottom: 6 }}>Confirm your details</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: 28, fontSize: '0.9rem' }}>Almost done! Just your name and email.</p>

                {/* Summary */}
                <div style={{ background: 'var(--off-white)', borderRadius: 12, padding: 20, marginBottom: 24, fontSize: '0.85rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Pickup Day</span>
                    <strong>{form.day}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span style={{ color: 'var(--text-muted)' }}>ZIP Code</span>
                    <strong>{form.zip}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Services</span>
                    <strong>{form.services.length > 0 ? form.services.join(', ') : 'Not specified'}</strong>
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label className="form-label">Full Name *</label>
                  <input className="form-input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your name" required />
                </div>
                <div style={{ marginBottom: 28 }}>
                  <label className="form-label">Email (optional — for receipt)</label>
                  <input className="form-input" value={form.email} onChange={e => setForm({...form, email: e.target.value})} type="email" placeholder="you@email.com" />
                </div>

                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 16, lineHeight: 1.6 }}>
                  By confirming, you agree to our <Link href="/terms" style={{ color: 'var(--blue)' }}>Terms</Link>. No charge until your order is confirmed. Cancel anytime by calling or texting us.
                </p>

                <div style={{ display: 'flex', gap: 12 }}>
                  <button type="button" className="btn-outline" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep(2)}>← Back</button>
                  <button type="submit" className="btn-primary" style={{ flex: 2, justifyContent: 'center', padding: 15 }}>✅ Confirm Pickup</button>
                </div>
              </form>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 20, flexWrap: 'wrap' }}>
            {['Free cancellation','No card required','SMS confirmation'].map(t => (
              <span key={t} style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>✓ {t}</span>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
