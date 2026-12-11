# Final Setup Guide

## 1. What you received

```
AHS-WEBSITE-FINAL/
├── index.html                  Main website
├── privacy-policy.html         Privacy Policy (draft)
├── terms-and-conditions.html   Terms & Conditions (draft)
├── robots.txt                  Search-engine rules
├── sitemap.xml                 Sitemap (uses aditihospitality.in – confirm domain)
├── README.md
├── TESTING_REPORT.md
├── MISSING_INFORMATION.md
├── FINAL_SETUP_GUIDE.md        This file
├── assets/
│   ├── css/style.css           Custom styles
│   ├── js/
│   │   ├── config.js           ★ Central business configuration
│   │   ├── gallery-data.js     ★ Gallery categories and comparison pairs
│   │   └── main.js             All interactions
│   ├── images/
│   │   ├── hero/glass-cleaning-hero.jpg
│   │   └── projects/           project-01…26 @ 800px and 1600px
│   ├── logos/                  AHS logo (+ 360px version, favicon)
│   └── vendor/                 Bootstrap 5.3.3 (CSS + JS, self-hosted)
└── documentation/
    └── image-mapping.csv       Original filename → project slug
```

Original reference photographs remain untouched in the handover pack (`AHS-WEBSITE/reference-assets/`).

## 2. Preview locally

Open `index.html` in a browser, or serve the folder:

```powershell
# PowerShell (no install needed)
cd AHS-WEBSITE-FINAL
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

or with any static server (for example `npx serve` or Python's `http.server`).

## 3. Update business information

Edit only `assets/js/config.js`:

```js
phone: '022 1234 5678',
email: 'hello@aditihospitality.in',
whatsapp: '919876543210',          // country code + number, digits only
address: '…',
reviewUrl: 'https://g.page/r/…',
social: { facebook: '…', instagram: '…', linkedin: '…' },
hours: { confirmed: true, schedule: [ … ] },   // only after verification
clientLogos: [ { src: 'assets/logos/client.png', alt: 'Client name' } ]
```

- As soon as a value stops being `[LIKE_THIS]`, the matching link, icon or button appears automatically.
- Never add API secrets to `config.js`; it runs in the browser.
- The site currently uses `+91 8779393194` for WhatsApp (inferred from the supplied phone). Confirm it is WhatsApp-enabled before publishing.
- The header has a light/dark theme toggle. The dark palette lives in the `[data-theme="dark"]` blocks of `assets/css/style.css`; the visitor's choice is stored in their browser (no server needed).

## 4. Enquiry form / Next.js API

The form validates fields, then either submits to the API or opens the 6-line enquiry in the visitor's email app. The WhatsApp buttons (hero and form) open WhatsApp with the same details; they are only shown when `whatsapp` is set.

To enable online sending:

1. Create a Next.js API route (for example `pages/api/enquiry.js` or `app/api/enquiry/route.js`) that accepts JSON:

```json
{ "fullName": "…", "mobile": "…", "email": "…", "company": "…", "service": "…", "message": "…" }
```

2. Validate on the server, send the email/notification, and return `200` only when the enquiry was actually accepted.
3. Set the endpoint in `assets/js/config.js` (`contact.apiEndpoint`), or inject it at deploy time.

The website shows success **only** when the API returns a successful response; it never claims delivery otherwise.

## 5. Gallery

- Categories: edit `category` in `assets/js/gallery-data.js` using `glass`, `office`, `flooring`, `carpet`, `deep` or `commercial`. A photo can belong to several categories: `category: ['flooring', 'carpet']`.
- Before/after: a pair is shown as a neutral candidate until you set `verified: true` and real `labelA`/`labelB` values. Only include genuine pairs (same subject, similar angle).
- Leather-chair photographs must be removed before publishing.

## 6. Images

Optimised JPEG copies are provided in two responsive widths. For WebP:

```powershell
# requires cwebp (WebP tools) or ImageMagick – not installed in this environment
cwebp -q 82 project-01-1600.jpg -o project-01-1600.webp
```

Then update the `srcset` generation in `assets/js/main.js` if you add WebP.

## 7. Before publishing – checklist

- [ ] Fill the placeholders in `config.js`.
- [ ] Confirm business hours (`hours.confirmed = true` only when verified).
- [ ] Confirm the domain in `robots.txt` / `sitemap.xml`.
- [ ] Legal review of the Privacy Policy and Terms & Conditions.
- [ ] Review every photograph: categories, leather-chair exclusion, before/after pairs.
- [ ] Configure the Next.js API endpoint and test a real submission.
- [ ] Verify the Google review link from the actual Business Profile.
- [ ] Re-run Lighthouse after any changes.
- [ ] Upload over HTTPS and submit the sitemap in Google Search Console.

## 8. Deploying

Any static host works: Netlify, Vercel (static), GitHub Pages, Cloudflare Pages, or shared hosting.
Upload the **contents** of `AHS-WEBSITE-FINAL/` to the web root. If you add a Next.js backend, host it separately (or use Next.js for the whole site) and point `apiEndpoint` at it.
