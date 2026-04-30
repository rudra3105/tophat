import Link from 'next/link'
import styles from './Footer.module.css'

const cities = [
  { label: 'Dallas', href: '/dry-cleaning-dallas-tx' },
  { label: 'Frisco', href: '/dry-cleaning-frisco-tx' },
  { label: 'Plano', href: '/dry-cleaning-plano-tx' },
  { label: 'McKinney', href: '/dry-cleaning-mckinney-tx' },
  { label: 'Flower Mound', href: '/dry-cleaning-flower-mound-tx' },
  { label: 'Southlake', href: '/dry-cleaning-southlake-tx' },
  { label: 'Coppell', href: '/dry-cleaning-coppell-tx' },
  { label: 'Irving', href: '/dry-cleaning-irving-tx' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.logoRow}>
              <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
                <path d="M20 3 L35 11 L35 15 L5 15 L5 11 Z" fill="#3B5BDB"/>
                <rect x="5" y="15" width="30" height="21" rx="3" fill="#1E2451"/>
                <circle cx="20" cy="25.5" r="7" stroke="#E91E8C" strokeWidth="2.5" fill="none"/>
                <circle cx="20" cy="25.5" r="3.5" fill="#E91E8C"/>
              </svg>
              <span className={styles.logoText}>
                <span className={styles.logoTop}>TOP HAT</span>
                <span className={styles.logoBottom}>CLEANERS</span>
              </span>
            </div>
            <p>Premium dry cleaning with free pickup & delivery across DFW. Trusted by 5,200+ families since 2017.</p>
            <div className={styles.contact}>
              <a href="tel:9725550100">📞 (972) 555-0100</a>
              <a href="mailto:hello@tophatcleaners.com">✉️ hello@tophatcleaners.com</a>
            </div>
          </div>

          {/* Services */}
          <div className={styles.col}>
            <h4>Services</h4>
            <ul>
              <li><Link href="/services/dry-cleaning">Dry Cleaning</Link></li>
              <li><Link href="/services/laundry">Laundry & Wash Fold</Link></li>
              <li><Link href="/saree-cleaning">Saree Cleaning 🔥</Link></li>
              <li><Link href="/services/household">Household Items</Link></li>
              <li><Link href="/services/wedding-gown">Wedding Gowns</Link></li>
              <li><Link href="/services/alterations">Alterations</Link></li>
              <li><Link href="/same-day">Same Day / Express</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className={styles.col}>
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/pickup-delivery">Pickup & Delivery ⭐</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/book">Book Pickup</Link></li>
              <li><Link href="/subscription">Subscription Plan</Link></li>
              <li><Link href="/reviews">Reviews</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Cities */}
          <div className={styles.col}>
            <h4>Locations</h4>
            <ul>
              {cities.map(c => (
                <li key={c.href}><Link href={c.href}>{c.label}</Link></li>
              ))}
              <li><Link href="/locations" style={{ color: '#E91E8C' }}>All Cities →</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Top Hat Cleaners · Dallas-Fort Worth, TX</p>
          <div className={styles.bottomLinks}>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/sitemap.xml">Sitemap</Link>
          </div>
          <p className={styles.serving}>Serving Dallas · Frisco · Plano · Flower Mound · Southlake · Coppell · McKinney · Allen & more</p>
        </div>
      </div>
    </footer>
  )
}
