import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export default function NotFound() {
  return (
    <>
      <Navbar />
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40, background: 'var(--off-white)', textAlign: 'center' }}>
        <div>
          <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: '6rem', background: 'var(--grad-main)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1, marginBottom: 16 }}>404</div>
          <h2 style={{ marginBottom: 12 }}>Page Not Found</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: 400, margin: '0 auto 32px' }}>The page you are looking for does not exist. Let us help you find what you need.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/" className="btn-primary">← Back to Home</Link>
            <Link href="/book" className="btn-outline">Book a Pickup →</Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
