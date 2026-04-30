import type { Metadata } from 'next'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = { title: 'Privacy Policy | Top Hat Cleaners' }

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <section style={{ background: 'var(--navy)', padding: '52px 20px' }}>
        <div className="container"><h1 style={{ color: 'white' }}>Privacy Policy</h1></div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          {[
            { title: 'Information We Collect', body: 'We collect your name, phone number, email address, and pickup address when you book a service. We also collect order history and payment information processed securely through Stripe.' },
            { title: 'How We Use Your Information', body: 'We use your information to schedule and complete your dry cleaning orders, send SMS order updates via Twilio, send order receipts and confirmations, and improve our service.' },
            { title: 'Information Sharing', body: 'We do not sell your personal information. We share data only with service providers necessary to operate our business (Stripe for payments, Twilio for SMS, Google for maps). All providers are bound by data protection agreements.' },
            { title: 'Data Security', body: 'All payment data is processed by Stripe and never stored on our servers. Customer data is stored securely and access is restricted to authorized personnel only.' },
            { title: 'SMS Communications', body: 'By providing your phone number, you consent to receive SMS notifications about your order status. You can opt out at any time by texting STOP to our number.' },
            { title: 'Contact', body: 'For privacy questions: hello@tophatcleaners.com or call (972) 555-0100.' },
          ].map((s, i) => (
            <div key={i} style={{ marginBottom: 32 }}>
              <h3 style={{ marginBottom: 10 }}>{s.title}</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>{s.body}</p>
            </div>
          ))}
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Last updated: January 2025</p>
        </div>
      </section>
      <Footer />
    </>
  )
}
