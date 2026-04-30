# 🧹 TOP HAT CLEANERS — WEBSITE

**Tech Stack:** Next.js 14 · TypeScript · Vercel · Sanity CMS · Stripe · Twilio · GA4 + GTM

---

## ⚡ QUICK START (Run Locally in 5 Minutes)

### Step 1 — Install Node.js
Download Node.js v18+ from: https://nodejs.org
Verify: `node -v` (should show v18 or higher)

### Step 2 — Clone / Download the project
```bash
# If using git:
git clone https://github.com/your-repo/tophat-cleaners.git
cd tophat-cleaners

# Or unzip the downloaded folder and open terminal in it
```

### Step 3 — Install dependencies
```bash
npm install
```
This installs Next.js, React, all packages. Takes 1-2 minutes.

### Step 4 — Set up environment variables
```bash
cp .env.example .env.local
```
Open `.env.local` in any text editor and fill in your API keys.
**For local testing, you only NEED:**
- Leave everything as-is to test without real APIs
- Site will work without API keys for UI testing

### Step 5 — Run the development server
```bash
npm run dev
```
Open your browser: **http://localhost:3000**

You should see the Top Hat Cleaners homepage! ✅

---

## 📁 PROJECT STRUCTURE

```
tophat-cleaners/
├── src/
│   ├── app/                          # Next.js App Router pages
│   │   ├── page.tsx                  # Homepage
│   │   ├── page.module.css           # Homepage styles
│   │   ├── layout.tsx                # Root layout (meta, schema, GTM)
│   │   ├── globals.css               # Global styles + brand colors
│   │   ├── book/page.tsx             # 3-step booking funnel
│   │   ├── pickup-delivery/page.tsx  # High-conversion P&D page
│   │   ├── pricing/page.tsx          # Full pricing table
│   │   ├── locations/page.tsx        # All cities index
│   │   ├── saree-cleaning/page.tsx   # Saree specialist page
│   │   ├── same-day/page.tsx         # Express service page
│   │   ├── dry-cleaning-[slug]-tx/   # Dynamic city pages
│   │   │   └── page.tsx              # Template for all 25+ cities
│   │   ├── sitemap.ts                # Auto-generated XML sitemap
│   │   └── robots.ts                 # SEO robots.txt
│   └── components/
│       ├── Navbar/
│       │   ├── Navbar.tsx            # Full desktop + mobile nav
│       │   └── Navbar.module.css
│       └── Footer/
│           ├── Footer.tsx
│           └── Footer.module.css
├── public/
│   ├── logo.png                      # Add your logo here
│   └── og-image.jpg                  # Add 1200x630 OG image
├── .env.example                      # API key template
├── .env.local                        # Your real keys (NOT committed)
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## 🏙️ ADDING MORE CITY PAGES

Open `src/app/dry-cleaning-[slug]-tx/page.tsx`

Add your city to the `cityData` object:

```typescript
'mckinney': {
  city: 'McKinney', state: 'TX', zip: ['75069','75070','75071','75072'],
  neighborhoods: ['Craig Ranch','Stonebridge Ranch','Adriatica','Heritage Ranch'],
  nearby: [
    { name: 'Frisco', slug: 'frisco' },
    { name: 'Allen', slug: 'allen' },
    { name: 'Plano', slug: 'plano' },
  ],
  reviewName: 'David C.', reviewNeighborhood: 'Craig Ranch',
  reviewQuote: 'Incredible service. My suits came back perfectly pressed every single time.',
},
```

The URL will auto-generate as: `/dry-cleaning-mckinney-tx`

---

## 🚀 DEPLOY TO VERCEL (Production)

### Step 1 — Create Vercel account
Go to https://vercel.com and sign up with GitHub.

### Step 2 — Push code to GitHub
```bash
git init
git add .
git commit -m "Initial Top Hat Cleaners website"
git remote add origin https://github.com/YOUR_USERNAME/tophat-cleaners.git
git push -u origin main
```

### Step 3 — Import to Vercel
1. Go to vercel.com/new
2. Click "Import Git Repository"
3. Select your `tophat-cleaners` repo
4. Click "Deploy"

### Step 4 — Add Environment Variables in Vercel
1. Go to your project → Settings → Environment Variables
2. Add ALL variables from `.env.example` with real values
3. Redeploy

### Step 5 — Add Custom Domain
1. Vercel Dashboard → Project → Settings → Domains
2. Add: `tophatcleaners.com` and `www.tophatcleaners.com`
3. Update DNS at your domain registrar to point to Vercel

---

## 🔑 SETTING UP EACH SERVICE

### Google Analytics (GA4)
1. Go to analytics.google.com
2. Create a new property → Get Measurement ID (G-XXXXXXXXXX)
3. Add to `.env.local`: `NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX`

### Google Tag Manager
1. Go to tagmanager.google.com
2. Create account → Get container ID (GTM-XXXXXXX)
3. Add to `.env.local`: `NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX`
4. The GTM code is already in `layout.tsx` — just update the ID

### Twilio SMS (Booking Confirmations)
1. Sign up at twilio.com
2. Get Account SID, Auth Token, and a phone number
3. Add to `.env.local`
4. Create API route: `src/app/api/booking/route.ts`

### Stripe (Payments)
1. Sign up at stripe.com
2. Get publishable key and secret key
3. Add to `.env.local`
4. Create payment route: `src/app/api/payment/route.ts`

### Sanity CMS (Content Management)
```bash
npm create sanity@latest -- --project YOUR_PROJECT_ID --dataset production
```
Gives you a visual dashboard to manage services, cities, pricing.

---

## 📊 PERFORMANCE TARGETS

| Metric | Target |
|--------|--------|
| LCP (Largest Contentful Paint) | < 1.5s |
| CLS (Cumulative Layout Shift) | < 0.05 |
| FID / INP | < 100ms |
| Page Load (3G) | < 3s |
| Lighthouse Score | 90+ |

**Already optimized:**
- ✅ Zero external JS on page load
- ✅ Fonts loaded with `display=swap` + preconnect
- ✅ CSS Modules (no runtime CSS-in-JS)
- ✅ Next.js Image component for lazy loading
- ✅ Static generation for all city pages
- ✅ No unnecessary third-party scripts

---

## 🗂️ PAGES BUILT

| Page | URL | Status |
|------|-----|--------|
| Homepage | `/` | ✅ Built |
| Booking Funnel | `/book` | ✅ Built |
| Pickup & Delivery | `/pickup-delivery` | ✅ Built |
| Pricing | `/pricing` | ✅ Built |
| Locations Index | `/locations` | ✅ Built |
| Saree Cleaning | `/saree-cleaning` | ✅ Built |
| Same Day Express | `/same-day` | ✅ Built |
| City Pages (×25) | `/dry-cleaning-[city]-tx` | ✅ Template built |
| Reviews | `/reviews` | 🔜 Next |
| About | `/about` | 🔜 Next |
| Contact | `/contact` | 🔜 Next |
| Subscription | `/subscription` | 🔜 Next |
| Services (6 pages) | `/services/[type]` | 🔜 Next |

---

## 🚨 IMPORTANT NOTES

1. **Replace GTM-XXXXXXX** in `layout.tsx` with your real GTM container ID
2. **Add your logo** to `public/logo.png`
3. **Update phone number** — search for `9725550100` and replace globally
4. **Update email** — search for `hello@tophatcleaners.com` and replace
5. **Remove "Tech Media Square" / "Jainami Infotech"** — not in this codebase (clean build)

---

## 📞 SUPPORT

Built for Top Hat Cleaners DFW. Questions? Contact your developer.
