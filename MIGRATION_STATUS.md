# Endurance Contracting — Migration Status & Known Issues

Last updated: 2026-05-21

## Architecture
- **Framework:** Next.js 14 App Router
- **Deploy:** Vercel auto-deploy from `main` branch
- **Repo:** https://github.com/Eddy1967/Endurance-Contracting
- **Live site:** https://www.endurancecontracting.com

---

## ✅ Working
| Item | Notes |
|---|---|
| Homepage loads | All HTML/CSS sections render |
| /residential, /commercial, /storm-damage, /gutters | Service pages load with nav + footer |
| /lawrenceville, /gainesville, /alpharetta, /winder | City pages load and are indexed in sitemap |
| Nav (desktop + mobile menu) | Scroll effect, hamburger, `next/link` |
| Footer | All links wired to correct routes |
| Phone links (tel:) | Work on mobile |
| Schema.org markup | Validates at validator.schema.org — 0 errors, 0 warnings |
| sitemap.xml | Loads at /sitemap.xml (9 URLs) |
| robots.txt | Exists at /robots.txt |
| City tags on service area map | Alpharetta, Gainesville, Winder, Lawrenceville link to city pages (gold) |
| Google Maps embed | Fixed — responsive width, 420px min-height |

---

## ❌ Broken / Not Working

### 1. ALL images missing on live site
- **Symptom:** Gallery shows 📷 placeholder icons. Hero section has no background images. Team, process, why-us section images missing.
- **Root cause:** `public/images/` subdirectories are empty in git — photos were never committed.
- **Fix:** Copy all photo folders into `public/images/` then run:
  ```
  git add public/images/
  git commit -m "Add image assets"
  git push origin main
  ```
- **Folders that need photos:**
  - `public/images/residential/`
  - `public/images/commercial/`
  - `public/images/before-after/`
  - `public/images/gutters/`
  - `public/images/storm/`
  - `public/images/buddy-the-racer/`
  - `public/images/team/`
  - `public/images/website/` ← hero backgrounds + why-us card images

### 2. Estimator buttons may not advance steps
- **Symptom:** Clicking "Residential" / "Commercial" buttons on the estimator form may not move to step 2.
- **Root cause:** Suspected z-index conflict from the spinning `::before` pseudo-element on `.est-form`. A z-index fix was deployed (2026-05-21).
- **Status:** Fix pushed — needs re-verification on live site after Vercel deploys.
- **If still broken:** Open browser DevTools → Console tab → look for red errors on the estimator page. Report the error text.

### 3. Form submissions (Web3Forms) — unverified
- **Symptom:** Unknown — Buddy hasn't confirmed whether emails arrive.
- **Forms:** Estimator, Contact form, Brochure download, Damage upload
- **Access key used:** `2717936d-a141-41f5-b334-fcafee022efe`
- **Fix/check:** Submit a test form → check `sales@endurancecontracting.com` inbox. Or log in at https://web3forms.com and check the dashboard.

### 4. Videos not loading
- **Symptom:** `public/videos/` directory is empty in git.
- **Root cause:** Same as images — never committed.
- **Fix:** Copy video files into `public/videos/` and push to git.

---

## ⚠️ Needs Attention (non-breaking)

| Item | Detail |
|---|---|
| `public/index.html` still live | The old static HTML file is still at `/index.html` and hasn't been deleted yet. Keep until all Next.js pages verified. |
| City pages missing from main nav | Lawrenceville, Gainesville etc. are only in Footer + service area tags. Could add a "Cities" dropdown to Nav later. |
| `public/images/logos/` is empty | If any section uses logo images, they'll be broken too. |
| `public/website/` is empty | Separate from `public/images/website/` — check if any files belong here. |

---

## 📋 Component Map

| File | Type | What it does |
|---|---|---|
| `app/layout.jsx` | Server | Root layout — fonts, schema JSON-LD, Nav, Footer |
| `app/globals.css` | CSS | All styles (single source of truth) |
| `app/page.jsx` | Server | Homepage — imports all client components |
| `app/components/Nav.jsx` | Client | Sticky nav, scroll effect, mobile hamburger |
| `app/components/Footer.jsx` | Client | Footer links |
| `app/components/HeroChannels.jsx` | Client | 8-slide hero with tab nav |
| `app/components/Estimator.jsx` | Client | Multi-step estimate form → Web3Forms |
| `app/components/Gallery.jsx` | Client | Filtered image gallery + lightbox |
| `app/components/DamageUpload.jsx` | Client | Drag-drop photo upload → Web3Forms |
| `app/components/FAQ.jsx` | Client | Accordion FAQ |
| `app/components/LiaChatbot.jsx` | Client | Lia AI chatbot widget |
| `app/components/VideoCard.jsx` | Client | Clickable video player cards |
| `app/components/ClientAnimations.jsx` | Client | Reveal animations, trust marquee, area tags, counters |
| `app/residential/page.jsx` | Server | Residential service page |
| `app/commercial/page.jsx` | Server | Commercial service page |
| `app/storm-damage/page.jsx` | Server | Storm damage service page |
| `app/gutters/page.jsx` | Server | Gutters service page |
| `app/[city]/page.jsx` | Server (SSG) | Dynamic city pages (lawrenceville, gainesville, alpharetta, winder) |

---

## 🚀 Deploy Process
```bash
git add -A
git commit -m "description of change"
git push origin main
# Vercel auto-deploys — takes ~2 minutes
```

## 🔧 Local Dev
```bash
npm run dev
# Visit http://localhost:3000
```

## 🐛 How to Report a Bug
1. Say what page/section is broken
2. Say what you expected vs. what you see
3. If possible, open browser DevTools (F12) → Console tab → copy any red error text
