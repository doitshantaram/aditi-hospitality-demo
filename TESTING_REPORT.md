# Testing Report – AHS Website

Date of testing: 11 December 2026
Environment: OpenCode in-app Chromium browser (desktop), Windows, site served over local HTTP and opened from `file://`.
Build tested: `AHS-WEBSITE-FINAL` (HTML5 + Bootstrap 5.3.3 + custom CSS + vanilla JS).

Only tests that were actually performed are listed as passed. Everything that could not be verified in this environment is listed honestly under "Not tested".

## 1. Bugs found and fixed during the audit

| # | Bug | Evidence | Fix | Retest |
|---|-----|----------|-----|--------|
| 1 | 12px horizontal overflow at 360px and 390px widths | Fixed-width iframe harness: `scrollWidth - clientWidth = 12` at 360 and 390 | Bootstrap `g-5` gutters exceed the 12px container padding on small screens; changed four rows to `g-4 g-lg-5` | Re-measured: 0px overflow at 360, 390, 768, 1024 and 1440 |
| 2 | Colour contrast failures | Lighthouse audit: `.eyebrow` 4.37:1 on `#F4F8FA`; `.why-num` 3.32:1 on white | `--cyan-dark` changed to `#0a5a74`; `.why-num` now uses it | Computed contrast 7.21:1 on cloud, 7.70:1 on white |
| 3 | Contact placeholder text contrast 2.72:1 | Lighthouse audit: `[COMPANY_PHONE]` etc. at `#8a9aa3` on `#F4F8FA` | Placeholder colour changed to `#4f6570` | Computed contrast 5.73:1 |
| 4 | Scroll-reveal animation used `opacity: 0`, making text fail contrast until scrolled into view | Lighthouse flagged form labels and headings at blended colours (e.g. 1.48:1) | Reveal now animates `transform` only, never opacity | Lighthouse accessibility back to 1.0 |
| 5 | Missing `robots.txt` | Lighthouse SEO audit: "robots.txt is not valid" (0.83) | Added `robots.txt` and `sitemap.xml` | Lighthouse SEO 1.0 over HTTP |
| 6 | Copy-button failure message was unhelpful | Manual clipboard test in headless evaluation returned "Copy failed" | Message now explains you can select and copy the message manually | Not re-tested (clipboard needs a real user gesture) |
| 7 | Typo in a gallery-data comment ("Leak-chair") | Code review | Corrected to "Leather-chair" | n/a |

## 2. Tests performed and passed

### Page loading
- `index.html`, `privacy-policy.html` and `terms-and-conditions.html` load with the stylesheet applied and the logo decoding.
- No console errors on `index.html` (checked via the browser console tool on `file://` and over HTTP).
- No failed network requests (62 requests captured, 0 failures).
- No broken local references: every `src`/`href` in the HTML, every `url()` in the CSS, and every static image path in the JS was checked on disk.

### Content rendering (from configuration)
- All required sections exist: header, home/hero, about, services, why choose us, our work, before/after, gallery, clients, testimonials, hours, contact, pre-footer, footer.
- All navigation anchors resolve to existing sections.
- 7 service cards rendered; the service dropdown contains the 7 services plus "Other / Not sure".
- 26 project photographs rendered; 3 before/after comparison cards; 7 business-hour rows with the "Awaiting confirmation" badge.
- Contact values render the supplied company details: phone `8779393194 / 9702944515` as `tel:+918779393194`, `aditiservices2213@gmail.com` as a `mailto:` link, and the Santacruz East address. Remaining placeholders (`[GOOGLE_REVIEW_LINK]`, social URLs, `[NEXTJS_API_ENDPOINT]`, `[CLIENT_LOGOS]`) are handled as described in `MISSING_INFORMATION.md`.
- Social area shows a note instead of broken links; the WhatsApp actions use `+91 8779393194` (not yet verified as WhatsApp-enabled); the review button is disabled while `[GOOGLE_REVIEW_LINK]` is a placeholder.
- Map iframe loads the Google Maps embed for the place resolved from the supplied short link (`19.0815074, 72.8783527`); the Get Directions and Open in Google Maps buttons use the exact supplied link.
- Official AHS logo loads in the header and footer; hero background loads the supplied glass-cleaning photograph.

### Interactions
- Gallery filters: selecting a category with no verified photos shows 0 items plus an explanatory empty state; "All" restores 26 items; `aria-pressed` updates correctly.
- Before/after slider: moving the range input to 25 updates the clip-path to `inset(0 75% 0 0)` and the handle to 25%; value 80 gives `inset(0 20% 0 0)`.
- Project lightbox: opens, image loads, caption reads "Project photograph 01 · 1 of 26", Next goes to project 02, Previous is disabled on the first item.
- Comparison lightbox: opens with both photographs loaded, captions "Photo 1"/"Photo 2", footer "Pair 1 of 3 · candidate – pending verification".
- Navbar collapse: `show()` and `hide()` change the state correctly (after transition).
- Contact form:
  - Empty submit shows the three required-field errors, the summary status, and focuses the first invalid field.
  - Invalid mobile and email produce specific messages.
  - Valid submit builds the exact 6-line message with real newlines; with no API endpoint configured it opens the message in the email app (`mailto:`) and states that it was not delivered.
  - The outgoing `mailto:` href was captured with a Chromium navigation listener and decoded: exactly 6 lines, the required labels, and `%0A` separators.
- Back-to-top button and scroll listener initialise without errors.
- All 26 gallery images decode in the browser (`naturalWidth > 0`).

### Responsive layout (measured, not visual)
The page was loaded in fixed-width iframes so that the CSS media queries respond to each width:

| Width | Horizontal overflow | Hamburger visible | Hero height |
|-------|--------------------|-------------------|-------------|
| 360px | 0px | yes | 580px |
| 390px | 0px | yes | 580px |
| 768px | 0px | yes | 640px |
| 1024px | 0px | no | 738px |
| 1440px | 0px | no | 738px |

### Accessibility, best practices and SEO (Lighthouse, Chromium desktop)
Final run on `http://localhost:8765/index.html`:

| Category | Score |
|----------|-------|
| Accessibility | 1.00 |
| Best Practices | 1.00 |
| SEO | 1.00 |

Additional checks: exactly one `H1`; all images have `alt` attributes; all form controls have labels; skip link present; focus styles defined.

## 3. Additional improvements applied after the first audit

These were identified as missing or improvable and were implemented and re-tested:

| Improvement | Verification |
|-------------|--------------|
| Canonical URLs, absolute Open Graph/Twitter image URLs, `og:site_name`, `og:url`, `og:image:alt` | Inspected the rendered `<head>`; Lighthouse SEO remains 1.0 |
| Hero image preload (LCP) | Page loads with no console errors |
| Service cards now preselect the service in the enquiry form | Clicking the "Carpet Cleaning" card link set the select to "Carpet Cleaning" |
| "Send by Email" fallback (native `mailto:` link) while no API endpoint exists | Generated href verified: `mailto:aditiservices2213@gmail.com?subject=…&body=…` with `%0A` newlines and all six fields; the actual email-client handoff was not tested |
| Lightbox keyboard navigation (arrow keys) | ArrowRight moved the viewer from project 01 to project 02 |
| Visible focus ring for the invisible comparison range input | CSS rule added (`:focus-visible` on the handle) |
| Disabled review link removed from the tab order | `tabindex="-1"` verified in the DOM |
| `maxlength` limits on form fields | Attributes present in the markup |
| 180×180 Apple touch icon | Generated and referenced by all pages |
| `404.html` page | Loads with correct title, heading, links and no console errors |
| `documentation/gallery-review.csv` worksheet for categories, leather-chair exclusion and pair approval | File included in the package |

## 4. Later round: animations, WhatsApp actions, dark mode and layout fixes

| Improvement | Verification |
|-------------|--------------|
| GSAP + ScrollTrigger animations (self-hosted 3.12.5) | Both libraries loaded and registered; 28 ScrollTriggers created; `.reveal` classes released; section, service, why, before/after, gallery, Find Us and contact triggers all fired on scroll; no inline opacity was introduced |
| Hero entrance timeline | Title measured at `translateY(32px)` on load and `translateY(0px)` after the timeline finished; eyebrow and buttons animate too |
| Extra CSS motion | Computed `heroSlowZoom` (24s) on the hero background and `whatsappPulse` (3.2s) on the floating button. The reduced-motion branch (CSS media query + GSAP `matchMedia`) is implemented but was not emulated with the available browser tooling |
| WhatsApp chat button in the hero | Rendered with `https://wa.me/918779393194?text=…`; restyled as a glass white/navy button so all three hero CTAs share 51px height and 8px radius |
| WhatsApp enquiry beside Send Enquiry | Invalid click is blocked and shows the field errors; valid click builds `wa.me/918779393194?text=…` and the decoded text contains the exact 6 lines in order |
| Dark mode using the supplied palette | Toggle present on `index.html`, `privacy-policy.html`, `terms-and-conditions.html` and `404.html`; switching changes `data-theme`/`data-bs-theme`, body background (`#0B1220`), text (`#F1F5F9`), cards (`#17263B`) and borders (`#26364D`); the choice persists after reload and the system preference is followed until the visitor chooses |
| Lighthouse in both themes | Accessibility 1.00, Best Practices 1.00, SEO 1.00 in light and dark mode, with no console errors |
| 360px overflow from the pre-header links and footer contact | Fixed with `min-width: 0`, wrapping and full-width pre-header links at narrow widths; 360px `scrollWidth` dropped from 370 to 340 |
| Local link/asset check | 68 local files (HTML, CSS `url()`, images, `srcset`) and 58 in-page/cross-page anchors checked: 0 broken; 32 external links skipped |
| Responsive re-test after the changes | `index.html`, `privacy-policy.html` and `404.html` at 360/390/768/1024/1440: no horizontal overflow at any width |
| Gallery categories supplied by AHS | Filter counts verified: glass 2, office 4, flooring 6, carpet 3, deep 4, commercial 9, all 26. Nine photos appear in more than one category exactly as listed (e.g. project-06 is flooring, carpet and commercial). |
| Contact actions | Phone links in the pre-header, contact list, Find Us panel and footer resolve to `tel:+918779393194`; email links resolve to `mailto:aditiservices2213@gmail.com`; WhatsApp links resolve to `wa.me/918779393194`. The review button is hidden while no review URL exists, so no visible link is dead. |
| Phone-screen polish | At 360px and 390px: form fields compute to 16px (prevents iOS focus zoom), hero and form buttons are full width, floating buttons use safe-area offsets, and there is no horizontal overflow. |

## 5. Not tested (could not be verified in this environment)

- **Visual appearance at each breakpoint.** No viewport emulation or image vision was available. Layout overflow and breakpoint behaviour were measured in iframes, but pixel-level visual review at 360/390/768/1024/1440 was not performed.
- **Content of the photographs.** Categories (glass, office, flooring, carpet, deep cleaning, commercial interiors), leather-chair identification, and genuine before/after verification need human visual review. All gallery photos are therefore `unclassified` and all comparison pairs are marked "candidate – pending verification".
- **Copy to clipboard.** Requires a real user gesture; the headless evaluation was refused by the browser.
- **Live enquiry submission.** No Next.js API endpoint was supplied; only the no-endpoint path was tested.
- **Cross-browser testing.** Only Chromium was available; Firefox/Safari/Edge were not tested.
- **WebP conversion.** No WebP encoder was available in this environment; optimised JPEGs with responsive `srcset` sizes are used instead.
- **Real mobile devices.** Not available.
- **Offline font behaviour.** Google Fonts is loaded externally with system fallbacks; a disconnected network was not simulated.
