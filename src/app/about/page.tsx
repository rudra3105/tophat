import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  title: 'About Top Hat Cleaners | DFW Dry Cleaning Since 2017',
  description: 'Top Hat Cleaners is DFW\'s premium pickup & delivery dry cleaning service. Founded 2017. 5,200+ customers. 4.9★ rated. Expert care for suits, sarees, and more.',
}

const team = [
  { name: 'Arjun Sharma', role: 'Founder & CEO', av: 'AS', color: 'blue', bio: 'Founded Top Hat Cleaners in 2017 after recognizing that DFW\'s growing professional community deserved a better dry cleaning experience — one that came to them.' },
  { name: 'Maria Lopez', role: 'Head of Garment Care', av: 'ML', color: 'pink', bio: '18 years of garment care experience. Certified by the Drycleaning & Laundry Institute. Leads all quality assurance and specialist training.' },
  { name: 'Raj Patel', role: 'Ethnic Wear Specialist', av: 'RP', color: 'navy', bio: 'Trained in India and the US on silk, Kanjivaram, Banarasi, and embellished ethnic wear. Leads our Indian garment care program.' },
  { name: 'Jessica Chen', role: 'Operations Manager', av: 'JC', color: 'blue', bio: 'Manages 25+ city pickup routes, driver coordination, and the Monday/Thursday delivery schedule that 5,200+ families rely on.' },
]

const milestones = [
  { year: '2017', title: 'Founded in Dallas', desc: 'Started with 3 employees and 2 pickup routes covering North Dallas.' },
  { year: '2018', title: 'Launched Saree Care', desc: 'Opened our dedicated ethnic wear division after hearing from the Indian community in Coppell and Plano.' },
  { year: '2019', title: 'Expanded to 10 Cities', desc: 'Pickup routes extended to Frisco, Plano, McKinney, and Allen.' },
  { year: '2021', title: '1,000 Active Customers', desc: 'Hit our first major milestone during a year when people needed reliable home services more than ever.' },
  { year: '2023', title: 'Launched Subscription', desc: 'Introduced our $29/month plan — now used by 60% of our repeat customers.' },
  { year: '2025', title: '5,200 Customers · 25 Cities', desc: 'Serving the entire DFW Metroplex with 847+ Google reviews at 4.9 stars.' },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section style={{ background: 'var(--navy)', padding: '80px 20px 90px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 20% 60%, rgba(59,91,219,0.2) 0%, transparent 55%), radial-gradient(ellipse at 80% 40%, rgba(233,30,140,0.15) 0%, transparent 55%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
          <div>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(59,91,219,0.18)', border: '1px solid rgba(59,91,219,0.35)', color: '#6B8EFF', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '6px 14px', borderRadius: '50px', marginBottom: 20 }}>
              🏆 DFW Since 2017
            </span>
            <h1 style={{ color: 'white', marginBottom: 16 }}>We Built the Dry Cleaning Service <span style={{ color: '#FF6EC7' }}>We Always Wanted</span></h1>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.02rem', lineHeight: 1.8, marginBottom: 28 }}>
              Top Hat Cleaners was founded in 2017 with one idea: DFW professionals and families deserve premium garment care that comes to them — not the other way around. Seven years later, we serve 5,200+ customers across 25 cities.
            </p>
            <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
              {[['5,200+', 'Customers'],['4.9★', 'Google Rating'],['25+', 'Cities'],['7 yrs', 'In Business']].map(([val, label]) => (
                <div key={label}>
                  <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: '2rem', color: 'white', lineHeight: 1 }}>{val}</div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', marginTop: 4 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: 'var(--navy-mid)', borderRadius: 20, padding: 36, border: '1px solid rgba(255,255,255,0.07)' }}>
            <h3 style={{ fontFamily: 'Nunito', fontWeight: 800, color: 'white', marginBottom: 20, fontSize: '1.05rem' }}>Our Mission</h3>
            <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, marginBottom: 20, fontSize: '0.95rem' }}>
              To deliver the most convenient, trusted, and expert garment care experience in DFW — so every customer can focus on what matters while we handle the rest.
            </p>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 20 }}>
              {['We never outsource your garments','We call before cleaning high-value pieces','We photograph every item at pickup','We treat your clothes like our own'].map(v => (
                <div key={v} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,0.65)', fontSize: '0.88rem', marginBottom: 10 }}>
                  <span style={{ color: '#E91E8C', fontWeight: 700 }}>✓</span> {v}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'start' }}>
          <div>
            <div className="section-tag tag-blue"><div className="tag-line line-blue" />Our Story</div>
            <h2 style={{ marginBottom: 20 }}>From 3 Employees to 25 Cities</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 16, lineHeight: 1.8 }}>
              Our founder, Arjun Sharma, was a DFW professional who was frustrated with the dry cleaning experience — driving out of his way, waiting in line, forgetting to pick up, and getting garments back poorly pressed. He knew there had to be a better way.
            </p>
            <p style={{ color: 'var(--text-muted)', marginBottom: 16, lineHeight: 1.8 }}>
              In 2017, Top Hat Cleaners launched with a simple promise: <strong>we come to you</strong>. Two pickup routes in North Dallas. Three employees. One van. Within a year, the South Asian community in Coppell and Plano reached out — they wanted specialists who understood silk sarees, Kanjivaram, and embellished ethnic wear. We listened.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
              Today we serve 25+ cities, run Monday and Thursday routes across DFW, and have built an in-house ethnic wear care program that customers travel from across the Metroplex to use. Our 4.9-star rating is built on one policy: <strong>never compromise on quality, communication, or trust.</strong>
            </p>
          </div>
          {/* Timeline */}
          <div>
            {milestones.map((m, i) => (
              <div key={i} style={{ display: 'flex', gap: 20, marginBottom: 24, alignItems: 'flex-start', position: 'relative' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                  <div style={{ width: 52, height: 52, borderRadius: '50%', background: i % 2 === 0 ? 'var(--blue-light)' : 'var(--pink-light)', color: i % 2 === 0 ? 'var(--blue)' : 'var(--pink)', fontFamily: 'Nunito', fontWeight: 900, fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{m.year}</div>
                  {i < milestones.length - 1 && <div style={{ width: 2, flex: 1, background: 'var(--gray-100)', minHeight: 24, marginTop: 4 }} />}
                </div>
                <div style={{ paddingTop: 12 }}>
                  <h4 style={{ marginBottom: 6, fontSize: '0.97rem' }}>{m.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ marginBottom: 48 }}>
            <div className="section-tag tag-pink"><div className="tag-line line-pink" />Our Team</div>
            <h2>The People Behind Your Clean Clothes</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
            {team.map((m, i) => (
              <div key={i} style={{ background: 'white', border: '1px solid var(--gray-100)', borderRadius: 16, padding: '28px 22px', textAlign: 'center' }}>
                <div style={{ width: 72, height: 72, borderRadius: '50%', background: m.color === 'blue' ? 'var(--blue-light)' : m.color === 'pink' ? 'var(--pink-light)' : '#EEF0FA', color: m.color === 'blue' ? 'var(--blue)' : m.color === 'pink' ? 'var(--pink)' : 'var(--navy)', fontFamily: 'Nunito', fontWeight: 900, fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>{m.av}</div>
                <h3 style={{ marginBottom: 4, fontSize: '1rem' }}>{m.name}</h3>
                <p style={{ color: m.color === 'blue' ? 'var(--blue)' : 'var(--pink)', fontSize: '0.78rem', fontWeight: 700, marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{m.role}</p>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <div style={{ marginBottom: 48 }}>
            <div className="section-tag tag-blue"><div className="tag-line line-blue" />Our Values</div>
            <h2>What We Stand For</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
            {[
              { icon: '🤝', title: 'Trust First', desc: 'Every garment is photographed at pickup. Every issue is communicated proactively. We operate with full transparency.' },
              { icon: '🎯', title: 'Never Outsource', desc: 'Your clothes never leave our facility to a subcontractor. Every item is processed by our trained in-house team.' },
              { icon: '📞', title: 'We Call You', desc: 'For any high-value, embellished, or complex garment, we call before cleaning to confirm the approach with you.' },
              { icon: '⭐', title: 'Quality or Redo', desc: 'If you are not 100% satisfied with any item, we reclean it at no charge. No questions, no hassle.' },
              { icon: '🌍', title: 'Community Focus', desc: 'We built our ethnic wear program specifically for DFW\'s South Asian community — because they asked, and we listened.' },
              { icon: '⚡', title: 'On Time, Every Time', desc: 'Our Monday/Thursday schedule is a commitment. We text you if anything changes. Your time matters.' },
            ].map((v, i) => (
              <div key={i} style={{ display: 'flex', gap: 16, padding: '22px 18px', background: 'var(--off-white)', borderRadius: 14, border: '1px solid var(--gray-100)', alignItems: 'flex-start' }}>
                <div style={{ fontSize: '1.6rem', flexShrink: 0 }}>{v.icon}</div>
                <div><h4 style={{ marginBottom: 6, fontSize: '0.95rem' }}>{v.title}</h4><p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>{v.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div style={{ background: 'var(--navy)', padding: '60px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'white', marginBottom: 14 }}>Experience the Difference</h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 480, margin: '0 auto 32px' }}>Join 5,200+ DFW customers who trust Top Hat Cleaners with their garments.</p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/book" className="btn-primary" style={{ fontSize: '1.05rem' }}>📦 Book Free Pickup</Link>
          <Link href="/contact" className="btn-outline-white">Contact Us →</Link>
        </div>
      </div>

      <Footer />
    </>
  )
}
