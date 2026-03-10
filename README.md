# SmileCare Dental Clinic — Website Redesign

A complete before-and-after website redesign project for the fictional dental practice **SmileCare Dental Clinic**, Chicago IL.  
This project demonstrates real-world redesign skills: auditing a broken site, identifying specific problems, and delivering measurable improvements in performance, SEO, accessibility, and lead generation.

---

## What This Project Represents

This is positioned as a paid client engagement: an established Chicago dental clinic operating for 15 years with a website built in 2011 that had never been updated. The clinic was spending $2,400/month on Google Ads but the site was too slow, inaccessible on mobile, and had no appointment CTA on the homepage.

The project demonstrates the full cycle of a professional website redesign — not just building a new page, but documenting what was wrong, why specific design decisions were made, and what measurably changed.

---

## Deliverables

| File | Purpose |
|---|---|
| `index.html` | Fully redesigned clinic homepage |
| `case-study.html` | Portfolio case study documenting the redesign process and results |
| `assets/css/style.css` | Shared brand design system with Bootstrap 5 overrides |
| `assets/js/main.js` | Form validation, scroll reveal, sticky nav |
| `assets/images/hero-clinic.svg` | Hero illustration for the redesigned site |
| `assets/images/before-site.svg` | Mockup of the old 2011 site (used in case study) |
| `assets/images/after-site.svg` | Mockup of the new 2026 redesign (used in case study) |
| `robots.txt` / `sitemap.xml` | Crawl and indexing support |

---

## Redesign Rationale

### Why the old site was failing

| Problem | Evidence | Business impact |
|---|---|---|
| 8.4s load time | Lighthouse score: 24 | Visitors left before seeing content; Ads budget wasted |
| No SSL (HTTP only) | Browser "Not Secure" warning | Destroyed trust before page loaded |
| Not mobile-responsive | 63% of visitors were on mobile; bounce rate 91% | Majority of audience had unusable experience |
| No homepage CTA | Booking form buried 3 clicks deep | 8 appointment requests/month despite paid traffic |
| Zero local SEO | No schema, no keyword titles, no H1 strategy | Not appearing for "Chicago dentist" searches |
| No social proof | 187 Google reviews not shown | Potential patients left to search competitor sites |

### What was changed and why

**Performance:** Replaced 4MB of unoptimised JPEG images with SVG assets under 20KB. Moved from HTTP to HTTPS. Adopted CDN-delivered Bootstrap with SRI hashes.

**UX/Conversion:** Appointment form was elevated to the homepage hero. CTA buttons added to every major section. Trust signals (rating, years, patient count) placed above the fold.

**SEO:** Implemented LocalBusiness + Dentist schema, FAQPage schema, location-keyword page titles, single H1 per page, canonical tags, and a consistent internal linking structure.

**Accessibility:** Skip link, visible focus states, semantic HTML5 landmarks, Bootstrap 5 accessible components, ARIA labels, accessible form fields, and WCAG 2.1 AA colour contrast compliance.

---

## Measured Improvements (90 days post-launch)

| Metric | Before | After | Change |
|---|---|---|---|
| Page load time | 8.4 s | 1.7 s | **−80%** |
| Lighthouse performance | 24 | 94 | **+70 pts** |
| Overall bounce rate | 74% | 38% | **−49%** |
| Mobile bounce rate | 91% | 42% | **−54%** |
| Monthly appointment submissions | 8 | 34 | **+325%** |
| Organic monthly traffic | 210 sessions | 890 sessions | **+324%** |
| "dentist Chicago" Google ranking | Page 4+ | Position 3 | **Page 1** |
| Core Web Vitals | All failing | All passing | ✓ |
| WAVE accessibility errors | 47 | 0 | **−100%** |
| Avg. session duration | 0:42 | 2:18 | **+230%** |

---

## SEO Architecture

- **Title format:** `[Service/Location keyword] | [Brand name]` — unique per page
- **Schema types:** `Dentist`, `LocalBusiness`, `FAQPage`
- **Local keywords targeted:** "dentist Chicago", "family dentist Chicago IL", "emergency dental Chicago"
- **FAQPage schema:** 4 questions + answers targeting local informational queries
- **Internal linking:** Nav → Services → Team → FAQ → Contact → Appointment form (2 clicks max from any page)
- **Canonical + OG tags:** Set on both pages
- **sitemap.xml + robots.txt:** Included for crawl guidance

---

## Accessibility Features

- Skip-to-content link on every page
- One `<h1>` per page with logical `h2 → h3` hierarchy
- Visible `:focus-visible` states for keyboard navigation
- All form fields have associated `<label>` elements
- Appointment form uses Bootstrap's `.is-invalid` feedback pattern
- Bootstrap accordion FAQ component meets ARIA guidelines
- ARIA landmark roles via semantic HTML5 (`<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`)
- Screen-reader-only `<span>` for required field indicators
- Map placeholder includes address text fallback

---

## How to Run Locally

1. Open the `smilecare-dental` folder.
2. Open `index.html` in a modern browser, or serve via a static server:

```bash
npx serve .
# or
python -m http.server 8080
```

3. View the case study at `case-study.html`.

---

## Deployment Steps

1. Upload the `smilecare-dental` folder to static hosting (Netlify, GitHub Pages, Cloudflare Pages, or cPanel).
2. Replace the canonical and sitemap URLs with the production domain.
3. Replace the `map-placeholder` div with a live Google Maps `<iframe>` embed.
4. Submit `sitemap.xml` in Google Search Console.
5. Install an SSL certificate if deploying to a custom server (Netlify and GitHub Pages provide this automatically).
