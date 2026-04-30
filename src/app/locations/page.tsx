import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  title: 'Dry Cleaning Locations DFW | Top Hat Cleaners Coverage Map',
  description: 'Top Hat Cleaners serves 25+ cities across DFW with free pickup & delivery. Dallas, Frisco, Plano, Flower Mound, Southlake, Coppell & more.',
}

const cities = [
  { name: 'Dallas', slug: 'dallas', zip: '75201–75230', highlight: true },
  { name: 'Frisco', slug: 'frisco', zip: '75033–75035', highlight: true },
  { name: 'Plano', slug: 'plano', zip: '75023–75093', highlight: false },
  { name: 'McKinney', slug: 'mckinney', zip: '75069–75072', highlight: false },
  { name: 'Allen', slug: 'allen', zip: '75002', highlight: false },
  { name: 'Flower Mound', slug: 'flower-mound', zip: '75022, 75028', highlight: true },
  { name: 'Southlake', slug: 'southlake', zip: '76092', highlight: true },
  { name: 'Coppell', slug: 'coppell', zip: '75019', highlight: true },
  { name: 'Irving', slug: 'irving', zip: '75014–75063', highlight: false },
  { name: 'Grapevine', slug: 'grapevine', zip: '76051', highlight: false },
  { name: 'Lewisville', slug: 'lewisville', zip: '75027–75029', highlight: false },
  { name: 'Carrollton', slug: 'carrollton', zip: '75006–75010', highlight: false },
  { name: 'Highland Village', slug: 'highland-village', zip: '75077', highlight: false },
  { name: 'Colleyville', slug: 'colleyville', zip: '76034', highlight: false },
  { name: 'Keller', slug: 'keller', zip: '76244–76248', highlight: false },
]

export default function LocationsPage() {
  return (
    <>
      <Navbar />
      <section style={{ background: 'var(--navy)', padding: '72px 20px 80px', textAlign: 'center' }}>
        <h1 style={{ color: 'white', marginBottom: 14 }}>Free Pickup &amp; Delivery <span style={{ color: '#FF6EC7' }}>Across DFW</span></h1>
        <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 500, margin: '0 auto' }}>
          We serve 25+ cities across the Dallas-Fort Worth Metroplex. Find your city and book a free pickup today.
        </p>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14 }}>
            {cities.map(city => (
              <Link key={city.slug} href={`/dry-cleaning-${city.slug}-tx`}
                style={{ background: city.highlight ? 'var(--blue-light)' : 'var(--off-white)', border: `1.5px solid ${city.highlight ? 'var(--blue)' : 'var(--gray-100)'}`, borderRadius: 12, padding: '18px 20px', transition: 'all 0.2s', display: 'block' }}>
                <div style={{ fontWeight: 700, fontSize: '0.97rem', color: city.highlight ? 'var(--blue)' : 'var(--text)', marginBottom: 4 }}>{city.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ZIP: {city.zip}</div>
                <div style={{ fontSize: '0.75rem', color: city.highlight ? 'var(--blue)' : 'var(--pink)', marginTop: 6, fontWeight: 600 }}>View page →</div>
              </Link>
            ))}
          </div>
          <div style={{ background: 'var(--pink-light)', borderRadius: 14, padding: '24px 28px', marginTop: 32, textAlign: 'center' }}>
            <p style={{ fontSize: '0.95rem', color: 'var(--pink)', fontWeight: 600, marginBottom: 12 }}>Don&apos;t see your city? We may still serve you!</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="tel:9725550100" className="btn-primary">📞 Call to Check Coverage</a>
              <Link href="/book" className="btn-outline" style={{ borderColor: 'var(--pink)', color: 'var(--pink)' }}>Try Booking Your ZIP →</Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
