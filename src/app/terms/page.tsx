import type { Metadata } from 'next'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = { title: 'Terms of Service | Top Hat Cleaners' }

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <section style={{ background: 'var(--navy)', padding: '52px 20px' }}>
        <div className="container"><h1 style={{ color: 'white' }}>Terms of Service</h1></div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          {[
            { title: 'Service Agreement', body: 'By booking a pickup with Top Hat Cleaners, you agree to these terms. We reserve the right to refuse service for items that are excessively damaged, contain hazardous materials, or cannot be safely cleaned.' },
            { title: 'Pickup & Delivery', body: 'Free pickup and delivery is provided on orders of $45 or more. Subscription members have no minimum. Same-day service is subject to availability and must be confirmed by phone by 10am on the day of service.' },
            { title: 'Garment Care', body: 'We follow care label instructions on all garments. Top Hat Cleaners is not responsible for damage to garments with incorrect, missing, or misleading care labels. We photograph all items at pickup.' },
            { title: 'Claims & Liability', body: 'If a garment is damaged during cleaning due to our error, our liability is limited to 10x the cleaning cost of that item. Claims must be made within 24 hours of delivery. We are not liable for pre-existing damage or inherent weaknesses in fabric.' },
            { title: 'Pricing', body: 'Prices are as listed on our website and confirmed at order acceptance. Final pricing may vary for items requiring special treatment. We will notify you before proceeding if additional charges apply.' },
            { title: 'Subscription', body: 'The monthly subscription is billed after your first completed pickup. You may cancel at any time before the next billing date. No refunds for the current billing period.' },
            { title: 'Contact', body: 'Questions about these terms: hello@tophatcleaners.com or (972) 555-0100.' },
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
