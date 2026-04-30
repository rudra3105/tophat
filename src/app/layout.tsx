import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Top Hat Cleaners | Dry Cleaning Pickup & Delivery DFW',
    template: '%s | Top Hat Cleaners DFW',
  },
  description:
    'Premium dry cleaning with free pickup & delivery across DFW. Suits, sarees, comforters, wedding gowns. 4.9★ rated. Book your free pickup online.',
  metadataBase: new URL('https://tophatcleaners.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://tophatcleaners.com',
    siteName: 'Top Hat Cleaners',
    title: 'Top Hat Cleaners | Dry Cleaning Pickup & Delivery DFW',
    description: 'Premium dry cleaning with free pickup & delivery across DFW.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Top Hat Cleaners | DFW Dry Cleaning',
    description: 'Free pickup & delivery. 4.9★ rated. Suits, sarees, gowns.',
  },
  robots: { index: true, follow: true },
  verification: { google: 'YOUR_GOOGLE_VERIFICATION' },
}

const schemaOrg = {
  '@context': 'https://schema.org',
  '@type': 'DryCleaningOrLaundry',
  name: 'Top Hat Cleaners',
  url: 'https://tophatcleaners.com',
  logo: 'https://tophatcleaners.com/logo.png',
  telephone: '+1-972-555-0100',
  email: 'hello@tophatcleaners.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dallas',
    addressRegion: 'TX',
    addressCountry: 'US',
  },
  areaServed: [
    'Dallas','Fort Worth','Frisco','Plano','McKinney','Allen',
    'Flower Mound','Southlake','Coppell','Irving','Lewisville',
    'Carrollton','Grapevine','Colleyville','Keller',
  ],
  priceRange: '$$',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '847',
  },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday'], opens: '07:00', closes: '19:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday'], opens: '08:00', closes: '17:00' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
        {/* Google Tag Manager — replace GTM-XXXXXXX */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-XXXXXXX');
        `}} />
      </head>
      <body>
        {/* GTM noscript */}
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX" height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} />
        </noscript>
        {children}
      </body>
    </html>
  )
}
