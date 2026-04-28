# D4 Digit — Free Digital Tools Platform

> The best free digital tools platform online — 50+ tools for SEO, text, image, coding, and productivity.  
> Built with Next.js 16, TypeScript, and Tailwind CSS. Deployed on Vercel. Domain: **www.d4digit.com**

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
# → http://localhost:3000

# 3. Build for production
npm run build

# 4. Start production server
npm run start
```

---

## 📁 Project Structure

```
d4digit-website/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout — global SEO metadata, fonts
│   │   ├── page.tsx                # Homepage
│   │   ├── globals.css             # Design system + CSS variables
│   │   ├── sitemap.ts              # Dynamic XML sitemap (auto-generates /sitemap.xml)
│   │   ├── robots.ts               # robots.txt (auto-generates /robots.txt)
│   │   ├── not-found.tsx           # Custom 404 page
│   │   ├── loading.tsx             # Global loading skeleton
│   │   ├── tools/
│   │   │   ├── page.tsx            # All tools directory (50+ tools)
│   │   │   └── [slug]/page.tsx     # Individual tool page template
│   │   ├── blog/
│   │   │   ├── page.tsx            # Blog listing page
│   │   │   └── [slug]/page.tsx     # Individual blog post template
│   │   ├── about/page.tsx          # About Us (EEAT)
│   │   ├── contact/page.tsx        # Contact Us + form
│   │   ├── authors/page.tsx        # Team / Authors (EEAT)
│   │   ├── privacy-policy/         # Privacy Policy
│   │   ├── terms-of-use/           # Terms of Use
│   │   ├── cookies-policy/         # Cookies Policy
│   │   ├── editorial-guidelines/   # Editorial Guidelines (EEAT)
│   │   └── sitemap/page.tsx        # HTML Sitemap page
│   └── components/
│       ├── Navbar.tsx              # Responsive navigation
│       ├── Footer.tsx              # Full EEAT footer
│       ├── BackToTop.tsx           # Scroll-to-top button
│       └── SchemaMarkup.tsx        # JSON-LD structured data
├── public/
│   ├── og-image.png                # Open Graph image (1200×630)
│   ├── site.webmanifest            # Web App Manifest
│   └── favicon.ico                 # Favicon (replace with real one)
├── next.config.ts                  # Next.js config + security headers + redirects
├── vercel.json                     # Vercel deployment config
└── package.json
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary Font | Syne (display/headings) |
| Body Font | DM Sans |
| Mono Font | JetBrains Mono |
| Background | `#0a0a0f` |
| Accent | `#6366f1` (Indigo) |
| Accent 2 | `#8b5cf6` (Violet) |
| Accent 3 | `#06b6d4` (Cyan) |
| Gradient | `135deg, #6366f1 → #8b5cf6 → #06b6d4` |

All design tokens are CSS custom properties defined in `globals.css`.

---

## 🔍 SEO Features

| Feature | Implementation |
|---------|---------------|
| Canonical URLs | `https://www.d4digit.com` enforced in layout + next.config.ts |
| XML Sitemap | Auto-generated at `/sitemap.xml` via `src/app/sitemap.ts` |
| robots.txt | Auto-generated at `/robots.txt` via `src/app/robots.ts` |
| Meta Tags | Unique title, description, OG, Twitter on every page |
| Structured Data | Organization, WebSite, SiteNavigation, Article, FAQ, SoftwareApplication JSON-LD |
| Open Graph | Full OG tags on all pages with `og-image.png` |
| Twitter Cards | `summary_large_image` on all pages |
| Security Headers | CSP, X-Frame-Options, HSTS via next.config.ts |
| www → non-www | Permanent redirect enforced |
| EEAT Pages | About, Authors, Editorial Guidelines, Privacy, Terms, Cookies |

---

## 🚢 Vercel Deployment

### Option A — Vercel Dashboard (Recommended)
1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Framework: **Next.js** (auto-detected)
5. Click **Deploy**
6. Add your custom domain `www.d4digit.com` in Project Settings → Domains

### Option B — Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```

---

## 🌐 Domain Setup (www.d4digit.com)

After deploying to Vercel:

1. In Vercel dashboard → Project → **Settings → Domains**
2. Add `d4digit.com` and `www.d4digit.com`
3. In your DNS provider, add:
   ```
   A     @    76.76.21.21
   CNAME www  cname.vercel-dns.com
   ```
4. SSL is automatic via Vercel

Note: `d4digit.com` automatically redirects to `www.d4digit.com` (configured in `next.config.ts`).

---

## 📋 Post-Deployment SEO Checklist

- [ ] Submit sitemap to Google Search Console: `https://www.d4digit.com/sitemap.xml`
- [ ] Verify domain in Google Search Console
- [ ] Update `google` verification code in `layout.tsx` metadata
- [ ] Replace `og-image.png` with actual designed OG image
- [ ] Add real favicon files (favicon.ico, favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png)
- [ ] Add Google Analytics or privacy-first analytics (Plausible)
- [ ] Test all pages with [Google Rich Results Test](https://search.google.com/test/rich-results)
- [ ] Run [PageSpeed Insights](https://pagespeed.web.dev/) on homepage
- [ ] Validate sitemap at Google Search Console → Sitemaps

---

## 📄 License

MIT — © 2026 D4 Digit. All rights reserved.
