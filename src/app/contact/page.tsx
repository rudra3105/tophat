'use client'
import { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handle = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: connect to email/CRM API
    setSent(true)
  }

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section style={{ background: 'var(--navy)', padding: '72px 20px 80px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50%, rgba(59,91,219,0.18) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ color: 'white', marginBottom: 14 }}>Get in <span style={{ color: '#FF6EC7' }}>Touch</span></h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 480, margin: '0 auto' }}>
            Questions about your order, coverage area, or ethnic wear care? We&apos;re here. Most inquiries answered within 2 hours during business hours.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 56, alignItems: 'start' }}>

          {/* Contact info */}
          <div>
            <h2 style={{ marginBottom: 28, fontSize: '1.6rem' }}>Contact Info</h2>
            {[
              { icon: '📞', title: 'Call or Text', val: '(972) 555-0100', sub: 'Mon–Fri 7am–7pm · Sat 8am–5pm', href: 'tel:9725550100' },
              { icon: '✉️', title: 'Email Us', val: 'hello@tophatcleaners.com', sub: 'Reply within 2 hours', href: 'mailto:hello@tophatcleaners.com' },
              { icon: '📦', title: 'Book a Pickup', val: 'tophatcleaners.com/book', sub: 'Online booking 24/7', href: '/book' },
            ].map((c, i) => (
              <a key={i} href={c.href} style={{ display: 'flex', gap: 16, padding: '20px 0', borderBottom: '1px solid var(--gray-100)', textDecoration: 'none' }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: i % 2 === 0 ? 'var(--blue-light)' : 'var(--pink-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>{c.icon}</div>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>{c.title}</div>
                  <div style={{ fontWeight: 700, color: 'var(--text)', fontSize: '0.95rem', marginBottom: 2 }}>{c.val}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.sub}</div>
                </div>
              </a>
            ))}

            <div style={{ background: 'var(--blue-light)', borderRadius: 14, padding: 24, marginTop: 28 }}>
              <h4 style={{ color: 'var(--blue)', marginBottom: 10 }}>Need Pickup Fast?</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 16 }}>Skip the contact form — book directly for fastest service.</p>
              <Link href="/book" className="btn-primary" style={{ fontSize: '0.9rem', padding: '11px 24px' }}>Book Pickup Now →</Link>
            </div>
          </div>

          {/* Form */}
          <div style={{ background: 'white', border: '1px solid var(--gray-100)', borderRadius: 20, padding: '40px 36px', boxShadow: 'var(--shadow-md)' }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ fontSize: '3.5rem', marginBottom: 16 }}>✅</div>
                <h3 style={{ marginBottom: 10 }}>Message Sent!</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>We&apos;ll reply to <strong>{form.email}</strong> within 2 hours during business hours.</p>
                <Link href="/" className="btn-outline" style={{ fontSize: '0.9rem' }}>← Back to Home</Link>
              </div>
            ) : (
              <form onSubmit={handle}>
                <h3 style={{ marginBottom: 6 }}>Send Us a Message</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: 28 }}>We respond within 2 hours</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
                  <div>
                    <label className="form-label">Full Name *</label>
                    <input className="form-input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your name" required />
                  </div>
                  <div>
                    <label className="form-label">Phone</label>
                    <input className="form-input" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} type="tel" placeholder="(214) 555-0000" />
                  </div>
                </div>
                <div style={{ marginBottom: 14 }}>
                  <label className="form-label">Email *</label>
                  <input className="form-input" value={form.email} onChange={e => setForm({...form, email: e.target.value})} type="email" placeholder="you@email.com" required />
                </div>
                <div style={{ marginBottom: 14 }}>
                  <label className="form-label">Subject</label>
                  <select className="form-input" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}>
                    <option value="">Select a topic...</option>
                    <option>Question about my order</option>
                    <option>Pickup & delivery coverage</option>
                    <option>Saree / ethnic wear care</option>
                    <option>Pricing question</option>
                    <option>Subscription plan</option>
                    <option>Partnership inquiry</option>
                    <option>Other</option>
                  </select>
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label className="form-label">Message *</label>
                  <textarea className="form-input" value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="How can we help you?" rows={5} required style={{ resize: 'vertical' }} />
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: 15, fontSize: '1rem' }}>
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
