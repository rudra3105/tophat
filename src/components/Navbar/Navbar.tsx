'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import styles from './Navbar.module.css'

const services = [
  { label: 'Dry Cleaning', href: '/services/dry-cleaning' },
  { label: 'Laundry & Wash Fold', href: '/services/laundry' },
  { label: 'Household Items', href: '/services/household' },
  { label: 'Coats & Leather', href: '/services/coats' },
  { label: 'Alterations', href: '/services/alterations' },
  { label: 'Uniforms', href: '/services/uniforms' },
]

const locations = [
  { label: 'Dallas', href: '/dry-cleaning-dallas-tx' },
  { label: 'Frisco', href: '/dry-cleaning-frisco-tx' },
  { label: 'Plano', href: '/dry-cleaning-plano-tx' },
  { label: 'Flower Mound', href: '/dry-cleaning-flower-mound-tx' },
  { label: 'Southlake', href: '/dry-cleaning-southlake-tx' },
  { label: 'Coppell', href: '/dry-cleaning-coppell-tx' },
  { label: 'McKinney', href: '/dry-cleaning-mckinney-tx' },
  { label: 'View All Cities →', href: '/locations' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.inner}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>
            <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
              <path d="M20 3 L35 11 L35 15 L5 15 L5 11 Z" fill="#3B5BDB"/>
              <rect x="5" y="15" width="30" height="21" rx="3" fill="#12163A"/>
              <circle cx="20" cy="25.5" r="7" stroke="#E91E8C" strokeWidth="2.5" fill="none"/>
              <circle cx="20" cy="25.5" r="3.5" fill="#E91E8C"/>
              <circle cx="10" cy="18" r="1.3" fill="rgba(255,255,255,0.5)"/>
              <circle cx="13.8" cy="18" r="1.3" fill="rgba(255,255,255,0.5)"/>
              <circle cx="17.6" cy="18" r="1.3" fill="rgba(255,255,255,0.5)"/>
            </svg>
            <span className={styles.logoText}>
              <span className={styles.logoTop}>TOP HAT</span>
              <span className={styles.logoBottom}>CLEANERS</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className={styles.desktopLinks}>
            <li><Link href="/" className={styles.navLink}>Home</Link></li>
            <li>
              <Link href="/pickup-delivery" className={`${styles.navLink} ${styles.featured}`}>
                Pickup &amp; Delivery ⭐
              </Link>
            </li>
            <li><Link href="/pricing" className={styles.navLink}>Prices</Link></li>
            <li
              className={styles.hasDropdown}
              onMouseEnter={() => setActiveDropdown('locations')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <span className={styles.navLink}>
                Locations <span className={styles.caret}>▾</span>
              </span>
              {activeDropdown === 'locations' && (
                <div className={styles.dropdown}>
                  {locations.map(l => (
                    <Link key={l.href} href={l.href} className={styles.dropItem}>{l.label}</Link>
                  ))}
                </div>
              )}
            </li>
            <li
              className={styles.hasDropdown}
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <span className={styles.navLink}>
                Services <span className={styles.caret}>▾</span>
              </span>
              {activeDropdown === 'services' && (
                <div className={styles.dropdown}>
                  {services.map(s => (
                    <Link key={s.href} href={s.href} className={styles.dropItem}>{s.label}</Link>
                  ))}
                </div>
              )}
            </li>
            <li>
              <Link href="/saree-cleaning" className={`${styles.navLink} ${styles.hot}`}>
                Saree &amp; Wedding Care 🔥
              </Link>
            </li>
            <li><Link href="/same-day" className={styles.navLink}>Same Day / Express</Link></li>
            <li><Link href="/reviews" className={styles.navLink}>Reviews</Link></li>
            <li><Link href="/about" className={styles.navLink}>About</Link></li>
          </ul>

          {/* Desktop CTA */}
          <div className={styles.desktopCta}>
            <a href="tel:9725550100" className={styles.callBtn}>📞 Call</a>
            <Link href="/book" className={styles.bookBtn}>Book Pickup →</Link>
          </div>

          {/* Hamburger */}
          <button
            className={styles.hamburger}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className={`${styles.bar} ${mobileOpen ? styles.barOpen1 : ''}`} />
            <span className={`${styles.bar} ${mobileOpen ? styles.barOpen2 : ''}`} />
            <span className={`${styles.bar} ${mobileOpen ? styles.barOpen3 : ''}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className={styles.mobileMenu}>
            {/* Conversion-first order for mobile */}
            <Link href="/book" className={styles.mobileBookBtn} onClick={() => setMobileOpen(false)}>
              📦 Book Pickup ⭐
            </Link>
            <a href="tel:9725550100" className={styles.mobileCallBtn}>
              ☎️ Call Now — (972) 555-0100
            </a>
            <div className={styles.mobileDivider} />
            <Link href="/pricing" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Prices</Link>
            <Link href="/locations" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Locations</Link>
            <Link href="/pickup-delivery" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Pickup &amp; Delivery</Link>
            <Link href="/services/dry-cleaning" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Services</Link>
            <Link href="/saree-cleaning" className={`${styles.mobileLink} ${styles.mobileFire}`} onClick={() => setMobileOpen(false)}>
              Saree Care 🔥
            </Link>
            <Link href="/same-day" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Same Day / Express</Link>
            <Link href="/reviews" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Reviews</Link>
            <Link href="/about" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>About</Link>
            <Link href="/contact" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Contact</Link>
          </div>
        )}
      </nav>

      {/* Sticky mobile call button — always visible on mobile */}
      <div className={styles.stickyMobileCall}>
        <a href="tel:9725550100" className={styles.stickyCallBtn}>
          📞 Call Now
        </a>
        <Link href="/book" className={styles.stickyBookMobile}>
          📦 Book
        </Link>
      </div>
    </>
  )
}
