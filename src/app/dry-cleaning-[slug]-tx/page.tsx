import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

// City data — add more cities here
const cityData: Record<string, {
  city: string; state: string; zip: string[];
  neighborhoods: string[];
  nearby: Array<{ name: string; slug: string }>;
  reviewName: string; reviewNeighborhood: string; reviewQuote: string;
}> = {
  'flower-mound': {
    city: 'Flower Mound', state: 'TX', zip: ['75022','75028'],
    neighborhoods: ['Lakeside Village','Canyon Falls','Wellington','Bridlewood','Chinn Chapel'],
    nearby: [{ name: 'Highland Village', slug: 'highland-village' }, { name: 'Lewisville', slug: 'lewisville' }, { name: 'Coppell', slug: 'coppell' }],
    reviewName: 'Priya R.', reviewNeighborhood: 'Lakeside Village', reviewQuote: 'They picked up my husband\'s suits on Tuesday and delivered them Thursday. The subscription literally pays for itself every month.',
  },
  'frisco': {
    city: 'Frisco', state: 'TX', zip: ['75033','75034','75035'],
    neighborhoods: ['Starwood','Lawler Park','Newman Village','Phillips Creek Ranch','Legacy Fields'],
    nearby: [{ name: 'Plano', slug: 'plano' }, { name: 'McKinney', slug: 'mckinney' }, { name: 'Allen', slug: 'allen' }],
    reviewName: 'Raj M.', reviewNeighborhood: 'Newman Village', reviewQuote: 'Best dry cleaning pickup service in Frisco. They even called before cleaning my Kanjivaram. Absolutely trust them with all ethnic wear.',
  },
  'plano': {
    city: 'Plano', state: 'TX', zip: ['75023','75024','75025','75074','75075'],
    neighborhoods: ['Legacy West','Willow Bend','Russell Creek','Preston Meadow','Chase Oaks'],
    nearby: [{ name: 'Frisco', slug: 'frisco' }, { name: 'Allen', slug: 'allen' }, { name: 'McKinney', slug: 'mckinney' }],
    reviewName: 'Sarah T.', reviewNeighborhood: 'Legacy West', reviewQuote: 'Fast, professional, and my clothes always come back perfectly pressed. The Monday/Thursday schedule is super convenient.',
  },
  'dallas': {
    city: 'Dallas', state: 'TX', zip: ['75201','75202','75204','75206','75209','75214','75219','75225','75230'],
    neighborhoods: ['Uptown','Highland Park','Lakewood','Oak Cliff','Preston Hollow','Deep Ellum','Bishop Arts'],
    nearby: [{ name: 'Irving', slug: 'irving' }, { name: 'Carrollton', slug: 'carrollton' }, { name: 'Garland', slug: 'garland' }],
    reviewName: 'Marcus J.', reviewNeighborhood: 'Uptown', reviewQuote: 'Living in Uptown without a car, this service is a lifesaver. Professional quality, always on time, and the app is intuitive.',
  },
  'southlake': {
    city: 'Southlake', state: 'TX', zip: ['76092'],
    neighborhoods: ['Carillon','Timarron','Ridgecrest','Lonesome Dove','Vaquero'],
    nearby: [{ name: 'Colleyville', slug: 'colleyville' }, { name: 'Grapevine', slug: 'grapevine' }, { name: 'Keller', slug: 'keller' }],
    reviewName: 'Jennifer L.', reviewNeighborhood: 'Timarron', reviewQuote: 'Exceptional service. My wedding gown came back beautifully preserved. The attention to detail is unlike any cleaner we\'ve used.',
  },
  'coppell': {
    city: 'Coppell', state: 'TX', zip: ['75019'],
    neighborhoods: ['Old Town Coppell','Northlake Woodlands','Magnolia Park','Woodland Hills','North Lake Estates'],
    nearby: [{ name: 'Irving', slug: 'irving' }, { name: 'Flower Mound', slug: 'flower-mound' }, { name: 'Lewisville', slug: 'lewisville' }],
    reviewName: 'Anita S.', reviewNeighborhood: 'Magnolia Park', reviewQuote: 'My Kanjivaram saree came back looking brand new. They called to confirm the fabric before cleaning. Highly recommend for ethnic wear.',
  },
}

type Props = { params: { slug: string } }

export async function generateStaticParams() {
  return Object.keys(cityData).map(slug => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = cityData[params.slug]
  if (!data) return { title: 'Location Not Found' }
  return {
    title: `Dry Cleaning ${data.city} ${data.state} | Free Pickup & Delivery | Top Hat Cleaners`,
    description: `Top Hat Cleaners offers premium dry cleaning in ${data.city}, TX with free pickup & delivery. Suits, sarees, gowns. Same-week turnaround. 4.9★ rated. Book now.`,
    alternates: { canonical: `https://tophatcleaners.com/dry-cleaning-${params.slug}-tx` },
  }
}

export default function CityPage({ params }: Props) {
  const data = cityData[params.slug]

  if (!data) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <h1>Location Not Found</h1>
            <Link href="/locations" className="btn-primary" style={{ marginTop: 20, display: 'inline-flex' }}>View All Locations →</Link>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'DryCleaningOrLaundry',
    name: `Top Hat Cleaners – ${data.city}`,
    url: `https://tophatcleaners.com/dry-cleaning-${params.slug}-tx`,
    telephone: '+1-972-555-0100',
    address: { '@type': 'PostalAddress', addressLocality: data.city, addressRegion: data.state, addressCountry: 'US' },
    areaServed: [data.city, ...data.neighborhoods],
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '847' },
  }

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Breadcrumb */}
      <div style={{ background: 'var(--off-white)', borderBottom: '1px solid var(--gray-100)', padding: '12px 20px' }}>
        <div className="container" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', gap: 8, alignItems: 'center' }}>
          <Link href="/" style={{ color: 'var(--text-muted)' }}>Home</Link> <span>›</span>
          <Link href="/locations" style={{ color: 'var(--text-muted)' }}>Locations</Link> <span>›</span>
          <span>{data.city} Dry Cleaning</span>
        </div>
      </div>

      {/* Hero */}
      <section style={{ background: 'var(--navy)', padding: '76px 20px 88px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 20% 50%, rgba(59,91,219,0.2) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(233,30,140,0.14) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr 340px', gap: 52, alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(233,30,140,0.14)', border: '1px solid rgba(233,30,140,0.3)', color: '#FF8FD4', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', padding: '6px 14px', borderRadius: '50px', marginBottom: 20 }}>
              📍 {data.city}, {data.state} · Free Pickup & Delivery
            </div>
            <h1 style={{ color: 'white', marginBottom: 16 }}>
              Dry Cleaning in {data.city} — <span style={{ color: '#FF6EC7' }}>Delivered Back to Your Door</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.02rem', maxWidth: 520, marginBottom: 32, lineHeight: 1.75 }}>
              Premium garment care for suits, sarees, wedding gowns & everyday items.
              We pick up, clean with care, and return to any address in {data.city} — all without you leaving home.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 32 }}>
              <Link href="/book" className="btn-primary">📦 Schedule Free Pickup →</Link>
              <a href="tel:9725550100" className="btn-outline-white">📞 (972) 555-0100</a>
            </div>
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              {['4.9★ rating','Same-week return',`Serving all ${data.city} ZIP codes`,'Free pickup'].map(t => (
                <span key={t} style={{ color: 'rgba(255,255,255,0.48)', fontSize: '0.8rem' }}>✓ {t}</span>
              ))}
            </div>
          </div>

          {/* Quick book card */}
          <div style={{ background: 'var(--navy-mid)', borderRadius: 20, padding: 28, border: '1px solid rgba(255,255,255,0.07)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'var(--grad-main)' }} />
            <h3 style={{ fontFamily: 'Nunito', fontWeight: 800, color: 'white', marginBottom: 4, fontSize: '1rem' }}>Book Pickup in {data.city}</h3>
            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.38)', marginBottom: 18 }}>60 seconds · No account required</p>
            {['ZIP Code', 'Pickup Day', 'Phone'].map((f, i) => (
              <div key={f} style={{ marginBottom: 12 }}>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 5 }}>{f}</label>
                {i === 1 ? (
                  <select style={{ width: '100%', padding: '10px 14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, color: 'white', fontSize: '0.88rem', fontFamily: 'Poppins' }}>
                    <option>Monday</option><option>Thursday</option>
                  </select>
                ) : (
                  <input defaultValue={i === 0 ? data.zip[0] : ''} style={{ width: '100%', padding: '10px 14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, color: 'white', fontSize: '0.88rem', fontFamily: 'Poppins' }} placeholder={i === 2 ? '(214) 555-0000' : data.zip[0]} />
                )}
              </div>
            ))}
            <Link href="/book" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: 13, display: 'flex' }}>Confirm Pickup →</Link>
            <p style={{ textAlign: 'center', fontSize: '0.7rem', color: 'rgba(255,255,255,0.25)', marginTop: 10 }}>No charge until confirmed</p>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <div style={{ background: 'white', borderBottom: '1px solid var(--gray-100)', padding: '18px 20px' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 16 }}>
          {[['⭐','4.9/5','Google Rating'],['📍','All Neighborhoods','Covered'],['⚡','48 Hrs','Turnaround'],['🚚','Free','Pickup & Delivery']].map(([icon, val, label]) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 0' }}>
              <span style={{ fontSize: '1.2rem' }}>{icon}</span>
              <div><strong style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: '1.1rem', display: 'block', lineHeight: 1 }}>{val}</strong><span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{label}</span></div>
            </div>
          ))}
        </div>
      </div>

      {/* Services for this city */}
      <section className="section">
        <div className="container">
          <div style={{ marginBottom: 40 }}>
            <div className="section-tag tag-pink"><div className="tag-line line-pink" />Services</div>
            <h2>What We Clean in {data.city}</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
            {[
              { e: '👔', name: 'Suits & Dry Cleaning', href: `/services/dry-cleaning` },
              { e: '🥻', name: 'Sarees & Ethnic Wear', href: `/saree-cleaning` },
              { e: '👚', name: 'Laundry & Wash Fold', href: `/services/laundry` },
              { e: '🛏️', name: 'Comforters & Bedding', href: `/services/household` },
              { e: '👰', name: 'Wedding Gown Care', href: `/services/wedding-gown` },
              { e: '⚡', name: 'Same Day Express', href: `/same-day` },
            ].map((s, i) => (
              <Link key={i} href={s.href} style={{ background: 'var(--off-white)', border: '1.5px solid var(--gray-100)', borderRadius: 12, padding: '22px 18px', display: 'flex', alignItems: 'center', gap: 14, transition: 'all 0.2s', textDecoration: 'none' }}>
                <span style={{ fontSize: '1.8rem' }}>{s.e}</span>
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{s.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Saree section */}
      <section className="section section-alt">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--pink-light)', color: 'var(--pink)', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '5px 14px', borderRadius: '50px', marginBottom: 16 }}>🥻 Ethnic Wear Specialists</div>
            <h2 style={{ marginBottom: 14 }}>Saree & Indian Ethnic Wear in {data.city}</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 20, fontSize: '0.97rem' }}>
              {data.city}&apos;s Indian community trusts Top Hat Cleaners for their most treasured garments. Our in-house specialists are trained on Kanjivaram, Banarasi, silk, zari, and mirror work — we never subcontract ethnic wear.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 24 }}>
              {['Silk Sarees','Kanjivaram','Banarasi','Lehengas','Sherwanis','Salwar Kameez'].map(item => (
                <div key={item} style={{ background: 'white', border: '1px solid var(--gray-100)', borderLeft: '3px solid var(--pink)', padding: '10px 14px', borderRadius: '0 8px 8px 0', fontSize: '0.85rem', fontWeight: 500 }}>{item}</div>
              ))}
            </div>
            <Link href="/saree-cleaning" className="btn-primary">Learn About Saree Care →</Link>
          </div>
          <div style={{ background: 'white', borderRadius: 16, padding: 28, border: '1px solid var(--gray-100)', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ background: 'var(--pink-light)', borderRadius: 12, padding: '18px', marginBottom: 20, textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>🥻</div>
              <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--pink)' }}>Fabric consultation included</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>We call before cleaning any high-value piece</p>
            </div>
            <div style={{ fontSize: '0.88rem', color: 'var(--text)', lineHeight: 1.75 }}>
              ✓ All silk types accepted<br />
              ✓ Zari and mirror work specialists<br />
              ✓ Hand-finishing on every saree<br />
              ✓ Traditional or hanger return<br />
              ✓ Never outsourced to third parties
            </div>
          </div>
        </div>
      </section>

      {/* Local review */}
      <section className="section">
        <div className="container" style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ background: 'var(--off-white)', border: '1px solid var(--gray-100)', borderRadius: 20, padding: '36px 40px', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 16, right: 28, fontFamily: 'Nunito', fontSize: '5rem', fontWeight: 900, color: 'var(--blue-light)', lineHeight: 1 }}>&ldquo;</div>
            <div style={{ color: '#FFB800', fontSize: '1.1rem', letterSpacing: 2, marginBottom: 16 }}>★★★★★</div>
            <p style={{ fontSize: '1.05rem', fontStyle: 'italic', color: 'var(--text)', lineHeight: 1.75, marginBottom: 20 }}>&ldquo;{data.reviewQuote}&rdquo;</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--blue-light)', color: 'var(--blue)', fontFamily: 'Nunito', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{data.reviewName.split(' ').map(n => n[0]).join('')}</div>
              <div><strong style={{ display: 'block', fontSize: '0.9rem' }}>{data.reviewName}</strong><span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{data.reviewNeighborhood}, {data.city}</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 720 }}>
          <div style={{ marginBottom: 36 }}>
            <div className="section-tag tag-blue"><div className="tag-line line-blue" />FAQ</div>
            <h2>Frequently Asked — {data.city}</h2>
          </div>
          {[
            { q: `Does Top Hat Cleaners pick up in ${data.city}?`, a: `Yes. We offer free doorstep pickup and delivery throughout all of ${data.city}, including ${data.neighborhoods.slice(0,3).join(', ')}, and surrounding areas. Schedule online or call (972) 555-0100.` },
            { q: 'How long does dry cleaning take?', a: 'Standard turnaround is 2–3 business days. Rush service (next-day) is available. Wedding gowns and heavily embellished sarees may require 5–7 days.' },
            { q: 'What ZIP codes do you serve?', a: `We serve ${data.zip.join(', ')} and surrounding areas. Not sure? Check your address on our coverage page or call us.` },
            { q: 'Do you clean sarees and ethnic wear?', a: `Absolutely. We specialize in silk sarees, lehengas, and sherwanis for the ${data.city} community. Our specialists are in-house — we never outsource ethnic wear.` },
          ].map((item, i) => (
            <div key={i} style={{ borderBottom: '1px solid var(--gray-100)', padding: '18px 0' }}>
              <h4 style={{ marginBottom: 8, fontSize: '0.95rem' }}>{item.q}</h4>
              <p style={{ fontSize: '0.87rem', color: 'var(--text-muted)' }}>{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Nearby cities */}
      <section className="section">
        <div className="container">
          <h3 style={{ marginBottom: 20 }}>Also Serving Nearby Cities</h3>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {data.nearby.map(city => (
              <Link key={city.slug} href={`/dry-cleaning-${city.slug}-tx`} style={{ background: 'var(--off-white)', border: '1.5px solid var(--gray-100)', borderRadius: 10, padding: '12px 18px', fontSize: '0.88rem', fontWeight: 600, transition: 'all 0.2s', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                {city.name} →
              </Link>
            ))}
            <Link href="/locations" style={{ background: 'var(--pink-light)', border: '1.5px solid var(--pink)', borderRadius: 10, padding: '12px 18px', fontSize: '0.88rem', fontWeight: 700, color: 'var(--pink)', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              All Cities →
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <div style={{ background: 'var(--grad-main)', padding: '52px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'white', marginBottom: 12 }}>Start Your First Free Pickup in {data.city}</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 28 }}>No minimum · Same-week return · 4.9★ rated by {data.city} families</p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/book" style={{ background: 'white', color: 'var(--pink)', fontFamily: 'Nunito', fontWeight: 800, fontSize: '1rem', padding: '14px 36px', borderRadius: '50px', display: 'inline-block' }}>Book Free Pickup →</Link>
          <a href="tel:9725550100" className="btn-outline-white">📞 Call (972) 555-0100</a>
        </div>
      </div>

      <Footer />
    </>
  )
}
