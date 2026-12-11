# AHS Website – Aditi Hospitality Services

Production-quality static website for Aditi Hospitality Services (AHS), a professional cleaning and housekeeping company.

Built with HTML5, Bootstrap 5.3.3 (self-hosted), custom CSS3 and vanilla JavaScript. No build step is required.

## Quick start

Open `index.html` in a browser, or serve the folder locally:

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
# then open http://localhost:8765/
```

## Key files

| File | Purpose |
|------|---------|
| `assets/js/config.js` | All business information (phone, email, hours, map, social links, API endpoint) |
| `assets/js/gallery-data.js` | Project categories and before/after pairs |
| `assets/js/main.js` | Gallery, comparison sliders, lightbox, form validation |
| `assets/css/style.css` | Brand styling |
| `documentation/image-mapping.csv` | Original photograph name → project slug |

## Documentation

- `FINAL_SETUP_GUIDE.md` – configuration, API integration, deployment
- `TESTING_REPORT.md` – what was tested, bugs fixed, and limitations
- `MISSING_INFORMATION.md` – everything the business still needs to provide

## Brand

- Navy `#064C6B`, Cyan `#1599BD`, Cloud White `#F4F8FA`, Ice Blue `#D9EDF4`, Slate `#273A46`, Warm Accent `#E9B65A`.
- Official AHS logo only (never a star or house icon).

## Important notes

- Placeholders in `[SQUARE BRACKETS]` are rendered as "pending" – the site never builds broken links from them.
- Business hours are provisional and marked "Awaiting confirmation".
- Before/after pairs are candidates until visually verified.
- All project photographs require visual review (categories, leather-chair exclusion) before publishing.
- Privacy Policy and Terms & Conditions are drafts pending business/legal review.
