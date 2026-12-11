# Missing Information

Everything below still requires input from the business. Nothing here has been invented.
All editable values live in **`assets/js/config.js`** (except legal wording).

## Contact details

| Item | Status |
|------|--------|
| Phone | **Supplied:** 8779393194 / 9702944515 |
| Email | **Supplied:** aditiservices2213@gmail.com |
| Address | **Supplied:** 117/9, Maratha Colony, Near Western Express Highway, Santacruz (East), Mumbai - 400055 |
| Domain | **Supplied:** aditihospitality.in (used in `sitemap.xml`, `robots.txt` and structured data) |
| WhatsApp number | Using **+91 8779393194**, inferred from the supplied phone. Not verified as WhatsApp-enabled – confirm it or replace `whatsapp` in `config.js`. |
| Support email | `helpdesk@aditihospitality.in` appears in the client requirement document but has not been published; confirm whether it should replace or accompany the Gmail address |

## Online presence

| Placeholder | Effect while missing |
|-------------|----------------------|
| `[GOOGLE_REVIEW_LINK]` | Review button is disabled; Google Maps profile link stays active |
| `[FACEBOOK_URL]` | Icon hidden (no broken link) |
| `[INSTAGRAM_URL]` | Icon hidden (no broken link) |
| `[LINKEDIN_URL]` | Icon hidden (no broken link) |
| `[CLIENT_LOGOS]` | Placeholder note; no invented client names |

## Business information

| Item | Status |
|------|--------|
| Business hours | Provisional (Mon–Sat 8 AM–9 PM, Thu 8 AM–9:30 PM, Sun 8 AM–9 PM) shown with an "Awaiting confirmation" badge. Set `hours.confirmed = true` only after verification. |
| Years operating / company history | Not supplied; not claimed anywhere on the site. |

## Development

| Item | Status |
|------|--------|
| `[NEXTJS_API_ENDPOINT]` | Not supplied. The form validates, then opens a pre-filled email or WhatsApp message; it cannot submit online. Set `contact.apiEndpoint` when the endpoint exists. Do not put secrets in this file. |
| Privacy Policy | Draft only – needs business and legal review (`privacy-policy.html`). |
| Terms & Conditions | Draft only – needs business and legal review (`terms-and-conditions.html`). |

## Image review (required before publishing)

| Task | Why |
|------|-----|
| Categorise the remaining photographs | AHS supplied categories for 18 of the 26 photos on 11 Dec 2026 (several belong to more than one category). Photos 12, 13, 14, 15, 18, 22, 23 and 24 are still `unclassified`. Edit `assets/js/gallery-data.js`. |
| Identify and remove leather-chair photographs | Cannot be verified automatically; all photos must be reviewed before publishing. |
| Verify before/after pairs | The 3 candidate pairs are marked "pending verification". Set `verified: true` and real Before/After labels only after confirming the same subject and similar angle. |
| Approve crops | The 512x384 images and `2025-11-25.png` are low-resolution and may be screenshot crops. |

## Confirmed

- Official logo and glass-cleaning hero photograph.
- Seven services.
- Google Maps business link: https://maps.app.goo.gl/8a8hmRTNukPNbBSYA
- Phone, email and address (as listed above).
