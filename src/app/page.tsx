import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Top Hat Cleaners | Dry Cleaning Pickup & Delivery DFW — Free Pickup',
  description: 'Premium dry cleaning with free pickup & delivery across DFW. Suits, sarees, wedding gowns, comforters. 4.9★ · 847 reviews · Book in 60 seconds.',
}

const services = [
  { emoji: '👔', name: 'Dry Cleaning', desc: 'Suits, blazers, dress shirts. Expert pressing & garment care.', price: 'From $7.99', href: '/services/dry-cleaning' },
  { emoji: '👚', name: 'Laundry & Wash Fold', desc: 'Everyday laundry sorted, washed, folded to your preferences.', price: 'From $1.29/lb', href: '/services/laundry' },
  { emoji: '🥻', name: 'Saree Cleaning', desc: 'Silk, Kanjivaram, Banarasi, lehengas. In-house specialists.', price: 'From $14.99', href: '/saree-cleaning' },
  { emoji: '🛏️', name: 'Household Items', desc: 'Comforters, duvets, curtains, throws. King size accepted.', price: 'From $24.99', href: '/services/household' },
  { emoji: '👰', name: 'Wedding Gown Care', desc: 'Preservation cleaning & museum-quality archival boxing.', price: 'From $199', href: '/services/wedding-gown' },
  { emoji: '🧥', name: 'Coats & Leather', desc: 'Down, wool, cashmere, leather. Lining inspection included.', price: 'From $19.99', href: '/services/coats' },
  { emoji: '✂️', name: 'Alterations', desc: 'Hemming, taking in, zipper repair by in-house team.', price: 'From $12', href: '/services/alterations' },
  { emoji: '⚡', name: 'Same Day / Express', desc: 'Rush service for urgent items. Confirm availability by 10am.', price: '+$10 rush fee', href: '/same-day' },
]

const whyUs = [
  { icon: '🏪', title: '24/7 Kiosk Drop-Off', desc: 'Drop garments anytime at our 24-hour kiosk — no appointment needed.' },
  { icon: '🚚', title: 'Free Pickup & Delivery', desc: 'We come to your door. No minimum for subscribers. Free on $45+ orders.' },
  { icon: '🥻', title: 'Ethnic Wear Specialists', desc: 'In-house saree & Indian ethnic wear experts. Never outsourced.' },
  { icon: '⚡', title: '48-Hr Turnaround', desc: 'Standard orders back within 2 business days. Rush available.' },
  { icon: '💳', title: 'Subscription Savings', desc: '$29/month gets unlimited pickups + 15% off every order.' },
  { icon: '📱', title: 'Real-Time SMS Updates', desc: 'Text notifications at pickup, cleaning, and delivery. No app needed.' },
]

const reviews = [
  { stars: 5, text: 'They picked up Monday and delivered suits by Thursday — pressed better than any cleaner in DFW. The subscription literally pays for itself.', name: 'Priya R.', loc: 'Flower Mound, TX', av: 'PR', color: 'blue' },
  { stars: 5, text: 'My Kanjivaram saree came back looking brand new. They called to confirm the fabric first. I will never go anywhere else for ethnic wear.', name: 'Anita S.', loc: 'Coppell, TX', av: 'AS', color: 'pink' },
  { stars: 5, text: 'Skeptical at first about a pickup-delivery model but WOW. Fast, communicative, my winter coats look incredible. 10/10 recommend.', name: 'Michael K.', loc: 'Frisco, TX', av: 'MK', color: 'navy' },
]

const cities = ['Dallas','Frisco','Plano','McKinney','Allen','Flower Mound','Southlake','Coppell','Irving','Grapevine','Lewisville','Carrollton','Highland Village','Colleyville','Keller']

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* URGENCY STRIP */}
      <div className={styles.urgency}>
        <div className={styles.urgencyInner}>
          <span className={styles.urgencyBadge}>🔥 Limited Slots</span>
          <span className={styles.urgencyText}>
            Same-day pickup slots filling fast — <strong>only 8 slots left today</strong> in DFW
          </span>
          <Link href="/book" className={styles.urgencyCta}>Claim Your Slot →</Link>
        </div>
      </div>

      {/* ========== HERO ========== */}
      <section className={styles.hero}>
        <div className={styles.heroBg1} />
        <div className={styles.heroBg2} />
        <div className={styles.heroGrid} />
        <div className={styles.heroInner}>
          <div className={styles.heroLeft}>
            <div className={styles.heroBadge}>
              <span className={styles.pulseDot} />
              DFW&apos;s #1 Rated Dry Cleaning Service
            </div>
            <h1>
              Premium Dry Cleaning —{' '}
              <span className={styles.accentBlue}>Picked Up</span> &{' '}
              <span className={styles.accentPink}>Delivered</span> to Your Door
            </h1>
            <p className={styles.heroSub}>
              Skip the trip. We come to you. Expert garment care for suits, sarees, gowns &
              everyday clothes — with free pickup &amp; delivery across DFW.
            </p>
            <div className={styles.heroActions}>
              <Link href="/book" className="btn-primary" style={{ fontSize: '1.05rem', padding: '16px 36px' }}>
                📦 Book Free Pickup
              </Link>
              <a href="tel:9725550100" className="btn-outline">
                📞 Call Now
              </a>
            </div>
            <div className={styles.heroTrust}>
              <div className={styles.trustItem}>⭐ 4.9/5 · 847 reviews</div>
              <div className={styles.trustItem}>✅ 5,200+ customers</div>
              <div className={styles.trustItem}>📍 25+ DFW cities</div>
              <div className={styles.trustItem}>⚡ Same-week return</div>
            </div>
          </div>

          {/* Booking card */}
          <div className={styles.heroCard}>
            <div className={styles.heroCardTop} />
            {/* Van SVG */}
            <svg viewBox="0 0 320 140" className={styles.vanSvg} fill="none">
              <rect x="0" y="110" width="320" height="30" fill="#1E2451" rx="3"/>
              <rect x="50" y="122" width="36" height="4" fill="rgba(255,255,255,0.12)" rx="2"/>
              <rect x="142" y="122" width="36" height="4" fill="rgba(255,255,255,0.12)" rx="2"/>
              <rect x="234" y="122" width="36" height="4" fill="rgba(255,255,255,0.12)" rx="2"/>
              <rect x="30" y="52" width="210" height="62" fill="#3B5BDB" rx="7"/>
              <path d="M210 52 L250 52 L270 80 L270 114 L210 114 Z" fill="#2C47C5"/>
              <path d="M216 58 L246 58 L262 78 L216 78 Z" fill="rgba(200,220,255,0.28)" rx="3"/>
              <rect x="68" y="62" width="56" height="30" fill="rgba(200,220,255,0.22)" rx="4"/>
              <rect x="138" y="62" width="56" height="30" fill="rgba(200,220,255,0.22)" rx="4"/>
              <rect x="36" y="92" width="168" height="16" fill="rgba(255,255,255,0.08)" rx="3"/>
              <text x="120" y="104" fill="white" fontFamily="Arial" fontWeight="bold" fontSize="8" textAnchor="middle" opacity="0.85">TOP HAT CLEANERS</text>
              <rect x="30" y="88" width="240" height="5" fill="#E91E8C" opacity="0.65"/>
              <circle cx="86" cy="115" r="14" fill="#0A0D24"/>
              <circle cx="86" cy="115" r="8" fill="#1E2451"/>
              <circle cx="86" cy="115" r="3.5" fill="#3B5BDB"/>
              <circle cx="224" cy="115" r="14" fill="#0A0D24"/>
              <circle cx="224" cy="115" r="8" fill="#1E2451"/>
              <circle cx="224" cy="115" r="3.5" fill="#3B5BDB"/>
              <ellipse cx="270" cy="94" rx="6" ry="5" fill="rgba(255,240,100,0.55)"/>
            </svg>

            <div className={styles.cardTitle}>Book Your Free Pickup</div>
            <div className={styles.cardSub}>No minimum · No account required</div>
            <div className={styles.formGroup}>
              <label className="form-label">ZIP Code</label>
              <input className="form-input" type="text" placeholder="75022, 75034..." style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'white' }} />
            </div>
            <div className={styles.formGroup}>
              <label className="form-label">Pickup Day</label>
              <select className="form-input" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'white' }}>
                <option>Choose a day</option>
                <option>Monday</option><option>Tuesday</option><option>Wednesday</option>
                <option>Thursday</option><option>Friday</option><option>Saturday</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label className="form-label">Phone</label>
              <input className="form-input" type="tel" placeholder="(214) 555-0000" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'white' }} />
            </div>
            <Link href="/book" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '13px' }}>
              Confirm My Pickup →
            </Link>
            <p className={styles.cardNote}>No charge until confirmed · Cancel anytime</p>
          </div>
        </div>
      </section>

      {/* ========== TRUST BAR ========== */}
      <div className={styles.trustBar}>
        {[
          { icon: '⭐', val: '4.9 / 5', label: 'Google Rating', color: 'blue' },
          { icon: '👕', val: '5,200+', label: 'Customers Served', color: 'pink' },
          { icon: '📍', val: '25+ Cities', label: 'Across DFW', color: 'blue' },
          { icon: '⚡', val: '48 Hours', label: 'Turnaround', color: 'pink' },
          { icon: '🚚', val: 'Free', label: 'Pickup & Delivery', color: 'blue' },
          { icon: '🏆', val: '7 Years', label: 'Serving DFW', color: 'pink' },
        ].map((item, i) => (
          <div key={i} className={styles.trustStat}>
            <div className={`${styles.trustIcon} ${item.color === 'blue' ? styles.tiBlue : styles.tiPink}`}>
              {item.icon}
            </div>
            <div>
              <strong>{item.val}</strong>
              <span>{item.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ========== HOW IT WORKS ========== */}
      <section className={`section section-alt ${styles.howSection}`}>
        <div className="container">
          <div className={`${styles.sectionHeader} text-center`}>
            <div className="section-tag tag-blue" style={{ justifyContent: 'center' }}>
              <div className="tag-line line-blue" />How It Works
            </div>
            <h2>Dry Cleaning Has Never Been This Easy</h2>
            <p className="text-muted" style={{ maxWidth: 540, margin: '12px auto 0' }}>
              Three steps. No trips. No waiting. Expert care returned to your door.
            </p>
          </div>
          <div className={styles.hiwGrid}>
            {[
              { num: '1', emoji: '📅', title: 'Schedule Pickup', desc: 'Book online in 60 seconds. Choose your day and ZIP — we confirm your slot immediately.' },
              { num: '2', emoji: '✨', title: 'We Clean with Care', desc: 'Every garment individually inspected, treated, and cleaned using the right method for each fabric.' },
              { num: '3', emoji: '🚚', title: 'We Deliver Back', desc: 'Fresh, pressed, packaged garments returned to your door within 48 hours. Hang up and done.' },
            ].map((step, i) => (
              <div key={i} className={styles.hiwCard}>
                <div className={styles.hiwEmoji}>{step.emoji}</div>
                <div className={`${styles.hiwNum} ${i === 0 ? styles.numBlue : i === 1 ? styles.numNavy : styles.numPink}`}>
                  {step.num}
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/book" className="btn-primary" style={{ fontSize: '1.05rem' }}>
              Start My First Pickup — Free →
            </Link>
          </div>
        </div>
      </section>

      {/* ========== SERVICES ========== */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className="section-tag tag-pink"><div className="tag-line line-pink" />Our Services</div>
            <h2>Everything Your Wardrobe Needs</h2>
            <p className="text-muted" style={{ maxWidth: 520, marginTop: 10 }}>
              From daily office wear to irreplaceable heirlooms — every garment gets individual expert attention.
            </p>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((s, i) => (
              <Link href={s.href} key={i} className={styles.serviceCard}>
                <div className={styles.serviceEmoji}>{s.emoji}</div>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
                <div className={styles.servicePrice}>{s.price}</div>
                <span className={styles.serviceLink}>Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== PRICING SNAPSHOT ========== */}
      <section className="section section-navy">
        <div className="container">
          <div className={`${styles.sectionHeader} text-center`}>
            <div className="section-tag" style={{ color: '#6B8EFF', justifyContent: 'center' }}>
              <div className="tag-line" style={{ background: '#6B8EFF' }} />Pricing
            </div>
            <h2 className="text-white">Transparent Pricing. No Surprises.</h2>
            <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 500, margin: '10px auto 0' }}>
              Starting prices for popular services. Minimum $45 for pickup & delivery orders.
            </p>
          </div>
          <div className={styles.pricingGrid}>
            {[
              { e: '👔', name: 'Dress Shirt', price: '$3.99', note: 'Pressed & hung' },
              { e: '🤵', name: '2-Piece Suit', price: '$18.99', note: 'Structured & pressed' },
              { e: '🥻', name: 'Saree (Silk)', price: '$14.99', note: 'Hand-finished' },
              { e: '🛏️', name: 'King Comforter', price: '$34.99', note: 'Cleaned & fluffed' },
              { e: '🧥', name: 'Winter Coat', price: '$24.99', note: 'Full inspection' },
            ].map((p, i) => (
              <div key={i} className={styles.priceCard}>
                <div className={styles.priceEmoji}>{p.e}</div>
                <div className={styles.priceName}>{p.name}</div>
                <div className={styles.priceVal}>{p.price}</div>
                <div className={styles.priceNote}>{p.note}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/pricing" className="btn-outline-white">View Full Pricing →</Link>
          </div>
        </div>
      </section>

      {/* ========== WHY CHOOSE US ========== */}
      <section className={`section section-alt`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className="section-tag tag-blue"><div className="tag-line line-blue" />Why Top Hat</div>
            <h2>The Difference You&apos;ll Feel After the First Order</h2>
          </div>
          <div className={styles.whyGrid}>
            {whyUs.map((w, i) => (
              <div key={i} className={styles.whyCard}>
                <div className={`${styles.whyIcon} ${i % 3 === 0 ? styles.wiBlue : i % 3 === 1 ? styles.wiPink : styles.wiNavy}`}>
                  {w.icon}
                </div>
                <div>
                  <h3>{w.title}</h3>
                  <p>{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== PICKUP SCHEDULE ========== */}
      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className={`${styles.sectionHeader} text-center`}>
            <div className="section-tag tag-pink" style={{ justifyContent: 'center' }}>
              <div className="tag-line line-pink" />Schedule
            </div>
            <h2>Pickup & Delivery Schedule</h2>
          </div>
          <div className={styles.scheduleCard}>
            <div className={styles.scheduleHeader}>📅 DFW Service Schedule</div>
            {[
              { label: 'Monday Pickup', value: '→ Delivered by Thursday', badge: '3 days', badgeStyle: 'blue' },
              { label: 'Thursday Pickup', value: '→ Delivered by Monday', badge: '3 days', badgeStyle: 'blue' },
              { label: 'Rush Service', value: 'Next-day available', badge: '+$10', badgeStyle: 'pink' },
              { label: 'Minimum Order', value: '$45 for pickup & delivery', badge: 'Free for subscribers', badgeStyle: 'blue' },
              { label: 'Hours', value: 'Mon–Fri 7am–7pm · Sat 8am–5pm', badge: null, badgeStyle: null },
            ].map((row, i) => (
              <div key={i} className={styles.scheduleRow} style={i === 4 ? { background: 'var(--blue-light)' } : {}}>
                <span className={styles.schedLabel} style={i === 4 ? { color: 'var(--blue)' } : {}}>{row.label}</span>
                <span className={styles.schedVal}>{row.value}</span>
                {row.badge && (
                  <span className={`${styles.schedBadge} ${row.badgeStyle === 'pink' ? styles.badgePink : styles.badgeBlue}`}>
                    {row.badge}
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/book" className="btn-primary">Book My Pickup Slot →</Link>
          </div>
        </div>
      </section>

      {/* ========== REVIEWS ========== */}
      <section className="section section-alt">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className="section-tag tag-pink"><div className="tag-line line-pink" />Reviews</div>
            <h2>What DFW Customers Say</h2>
            <p className="text-muted" style={{ marginTop: 8 }}>4.9 stars · 847+ verified Google reviews</p>
          </div>
          <div className={styles.reviewsGrid}>
            {reviews.map((r, i) => (
              <div key={i} className={styles.reviewCard}>
                <div className={styles.reviewStars}>{'★'.repeat(r.stars)}</div>
                <p className={styles.reviewText}>&ldquo;{r.text}&rdquo;</p>
                <div className={styles.reviewer}>
                  <div className={`${styles.reviewAv} ${r.color === 'blue' ? styles.avBlue : r.color === 'pink' ? styles.avPink : styles.avNavy}`}>
                    {r.av}
                  </div>
                  <div>
                    <div className={styles.reviewName}>{r.name}</div>
                    <div className={styles.reviewLoc}>{r.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/reviews" className="btn-outline">Read All 847 Reviews →</Link>
          </div>
        </div>
      </section>

      {/* ========== CITIES ========== */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className="section-tag tag-blue"><div className="tag-line line-blue" />Coverage</div>
            <h2>Free Pickup Across DFW</h2>
            <p className="text-muted" style={{ marginTop: 8 }}>We serve 25+ cities across Dallas-Fort Worth. Find your city below.</p>
          </div>
          <div className={styles.citiesGrid}>
            {cities.map((city) => (
              <Link
                key={city}
                href={`/dry-cleaning-${city.toLowerCase().replace(/\s+/g, '-')}-tx`}
                className={styles.cityChip}
              >
                {city} <span>→</span>
              </Link>
            ))}
            <Link href="/locations" className={`${styles.cityChip} ${styles.cityAll}`}>
              All Cities → <span></span>
            </Link>
          </div>
        </div>
      </section>

      {/* ========== FINAL CTA ========== */}
      <section className={styles.ctaFinal}>
        <div className={styles.ctaBg1} />
        <div className={styles.ctaBg2} />
        <div className={styles.ctaInner}>
          <h2>Ready to Never Visit a Dry Cleaner Again?</h2>
          <p>Join 5,200+ DFW customers who get their garments picked up, cleaned by experts, and delivered back — without leaving home.</p>
          <div className={styles.ctaActions}>
            <Link href="/book" className="btn-primary" style={{ fontSize: '1.05rem', padding: '16px 40px' }}>
              📦 Book Free Pickup Now
            </Link>
            <a href="tel:9725550100" className="btn-outline-white">
              📞 (972) 555-0100
            </a>
          </div>
          <div className={styles.guarantees}>
            {['Free pickup & delivery','No commitment required','100% satisfaction guarantee','Same-week return'].map(g => (
              <div key={g} className={styles.gItem}><span style={{ color: '#6B8EFF' }}>✓</span> {g}</div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
