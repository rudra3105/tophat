import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  title: 'Customer Reviews | Top Hat Cleaners DFW — 4.9★ Rated',
  description: 'Read 847+ verified reviews for Top Hat Cleaners DFW. 4.9/5 stars on Google. Real customers from Dallas, Frisco, Plano, Flower Mound, and across DFW.',
}

const reviews = [
  { name: 'Priya R.', loc: 'Flower Mound, TX', av: 'PR', color: 'blue', stars: 5, date: 'March 2025', service: 'Subscription · Suits', text: 'They picked up my husband\'s suits on Tuesday and delivered them Thursday — pressed better than any cleaner we\'ve used in DFW. Six months as subscribers and we will never go back to drop-off.' },
  { name: 'Anita S.', loc: 'Coppell, TX', av: 'AS', color: 'pink', stars: 5, date: 'February 2025', service: 'Saree Cleaning', text: 'My Kanjivaram came back looking brand new. They called before cleaning to confirm the fabric — I have never had a dry cleaner do that. This is the only place I\'ll trust with my sarees, ever.' },
  { name: 'Michael K.', loc: 'Frisco, TX', av: 'MK', color: 'navy', stars: 5, date: 'January 2025', service: 'Dry Cleaning · Coats', text: 'Skeptical at first about a pickup-delivery model but completely blown away. Fast, communicative, winter coats looked incredible. The subscription literally pays for itself after 2 orders.' },
  { name: 'Jennifer L.', loc: 'Southlake, TX', av: 'JL', color: 'blue', stars: 5, date: 'March 2025', service: 'Wedding Gown Preservation', text: 'Used them for wedding gown preservation. The entire process was explained step-by-step. Five months later the dress is pristine in its archival box. Absolutely worth every penny.' },
  { name: 'Raj M.', loc: 'Plano, TX', av: 'RM', color: 'pink', stars: 5, date: 'February 2025', service: 'Saree · Ethnic Wear', text: 'Best dry cleaning pickup service in Plano. They handle sarees with real expertise — called before cleaning my heavily embellished lehenga. Highly recommend for Indian ethnic wear.' },
  { name: 'Sarah T.', loc: 'McKinney, TX', av: 'ST', color: 'navy', stars: 5, date: 'January 2025', service: 'Laundry · Dry Cleaning', text: 'Fast, professional, and my clothes always come back perfectly pressed. The Monday/Thursday schedule is super convenient for our family of five.' },
  { name: 'David C.', loc: 'Allen, TX', av: 'DC', color: 'blue', stars: 5, date: 'December 2024', service: 'Subscription', text: '3 months into my subscription and I cannot imagine managing without it. Everything is handled perfectly — from pickup to delivery. The 15% discount adds up fast too.' },
  { name: 'Meera P.', loc: 'Irving, TX', av: 'MP', color: 'pink', stars: 5, date: 'March 2025', service: 'Silk Sarees', text: 'Brought four silk sarees including a very delicate Mysore silk. Each came back perfectly cleaned and hand-folded. The attention to detail is unmatched. Will be a loyal customer for life.' },
  { name: 'Tom H.', loc: 'Grapevine, TX', av: 'TH', color: 'navy', stars: 5, date: 'February 2025', service: 'Comforters · Bedding', text: 'Had three king comforters cleaned — picked up Monday and back Thursday fluffy and fresh. So much easier than hauling them to a laundromat. Excellent value.' },
  { name: 'Linda W.', loc: 'Carrollton, TX', av: 'LW', color: 'blue', stars: 4, date: 'January 2025', service: 'Dry Cleaning', text: 'Very reliable service. Only giving 4 stars because one shirt took an extra day due to a rush of orders, but they texted me proactively and apologized. Great communication.' },
  { name: 'Arun K.', loc: 'Lewisville, TX', av: 'AK', color: 'pink', stars: 5, date: 'March 2025', service: 'Sherwani · Ethnic Wear', text: 'Got my sherwani cleaned for a wedding — it came back looking absolutely pristine. The pleating and finishing were perfect. Highly recommend for special occasion ethnic wear.' },
  { name: 'Christine B.', loc: 'Highland Village, TX', av: 'CB', color: 'navy', stars: 5, date: 'February 2025', service: 'Alterations · Dry Cleaning', text: 'Had a blazer altered and dry cleaned in the same order. Perfect fit, perfect pressing. Fastest turnaround I\'ve seen. The driver was also super professional and friendly.' },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Top Hat Cleaners',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '847',
    bestRating: '5',
    worstRating: '1',
  },
  review: reviews.slice(0, 5).map(r => ({
    '@type': 'Review',
    author: { '@type': 'Person', name: r.name },
    reviewRating: { '@type': 'Rating', ratingValue: r.stars },
    reviewBody: r.text,
    datePublished: r.date,
  })),
}

export default function ReviewsPage() {
  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <section style={{ background: 'var(--navy)', padding: '80px 20px 90px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%, rgba(59,91,219,0.22) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,183,0,0.15)', border: '1px solid rgba(255,183,0,0.3)', color: '#FFD700', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '6px 16px', borderRadius: '50px', marginBottom: 20 }}>
            ⭐ Verified Reviews
          </div>
          <h1 style={{ color: 'white', marginBottom: 14 }}>What DFW Customers <span style={{ color: '#FF6EC7' }}>Say About Us</span></h1>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, marginBottom: 12 }}>
            <span style={{ color: '#FFB800', fontSize: '1.6rem', letterSpacing: 3 }}>★★★★★</span>
            <span style={{ color: 'white', fontFamily: 'Nunito', fontWeight: 900, fontSize: '2rem' }}>4.9</span>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1rem' }}>/ 5</span>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.95rem', marginBottom: 32 }}>Based on 847+ verified Google reviews</p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/book" className="btn-primary">📦 Book Free Pickup</Link>
            <a href="https://g.page/tophatcleaners/review" target="_blank" rel="noopener noreferrer" className="btn-outline-white">Write a Review →</a>
          </div>
        </div>
      </section>

      {/* Rating summary bar */}
      <div style={{ background: 'white', borderBottom: '1px solid var(--gray-100)', padding: '24px 20px' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 20 }}>
          {[['5 ★', '89%', 'blue'], ['4 ★', '8%', 'blue'], ['3 ★', '2%', 'blue'], ['2 ★', '0.5%', 'blue'], ['1 ★', '0.5%', 'blue']].map(([stars, pct, _]) => (
            <div key={stars} style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 160 }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)', minWidth: 32 }}>{stars}</span>
              <div style={{ flex: 1, height: 8, background: 'var(--gray-100)', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: pct, background: '#FFB800', borderRadius: 4 }} />
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', minWidth: 36 }}>{pct}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews grid */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
            {reviews.map((r, i) => (
              <div key={i} style={{ background: 'white', border: '1px solid var(--gray-100)', borderRadius: 16, padding: '26px 22px', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 14, right: 20, fontFamily: 'Nunito', fontSize: '4rem', fontWeight: 900, color: r.color === 'blue' ? 'var(--blue-light)' : r.color === 'pink' ? 'var(--pink-light)' : '#EEF0FA', lineHeight: 1 }}>&ldquo;</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div style={{ color: '#FFB800', fontSize: '0.9rem', letterSpacing: 2 }}>{'★'.repeat(r.stars)}</div>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{r.date}</span>
                </div>
                <span style={{ display: 'inline-block', background: r.color === 'blue' ? 'var(--blue-light)' : r.color === 'pink' ? 'var(--pink-light)' : '#EEF0FA', color: r.color === 'blue' ? 'var(--blue)' : r.color === 'pink' ? 'var(--pink)' : 'var(--navy)', fontSize: '0.7rem', fontWeight: 700, padding: '3px 10px', borderRadius: '50px', marginBottom: 12 }}>{r.service}</span>
                <p style={{ fontSize: '0.88rem', fontStyle: 'italic', lineHeight: 1.72, marginBottom: 18, color: 'var(--text)' }}>&ldquo;{r.text}&rdquo;</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 38, height: 38, borderRadius: '50%', background: r.color === 'blue' ? 'var(--blue-light)' : r.color === 'pink' ? 'var(--pink-light)' : '#EEF0FA', color: r.color === 'blue' ? 'var(--blue)' : r.color === 'pink' ? 'var(--pink)' : 'var(--navy)', fontFamily: 'Nunito', fontWeight: 900, fontSize: '0.82rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{r.av}</div>
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700 }}>{r.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{r.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load more placeholder */}
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 16 }}>Showing 12 of 847 reviews</p>
            <a href="https://g.page/tophatcleaners/review" target="_blank" rel="noopener noreferrer" className="btn-outline">View All 847 on Google →</a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div style={{ background: 'var(--grad-main)', padding: '52px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'white', marginBottom: 12 }}>Join 5,200+ Happy DFW Customers</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 28 }}>Free pickup · Expert cleaning · Same-week delivery</p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/book" style={{ background: 'white', color: 'var(--pink)', fontFamily: 'Nunito', fontWeight: 800, fontSize: '1rem', padding: '14px 36px', borderRadius: '50px', display: 'inline-block' }}>Book Free Pickup →</Link>
          <a href="tel:9725550100" className="btn-outline-white">📞 (972) 555-0100</a>
        </div>
      </div>

      <Footer />
    </>
  )
}
