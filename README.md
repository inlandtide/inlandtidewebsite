# Moulding Saint Louis — Website

Welcome to the repository for the Moulding Saint Louis website. This document provides architectural context, integration details, brand direction, page structure, and environment variable requirements for developers or AI agents working on this project in the future.

## Instructions for AI Agents & Developers

Please follow these rules on every contribution:

**1. Update the Changelog before every push.**
Before committing and pushing any changes, open `CHANGELOG.md` and add a short summary of what was changed, added, or fixed under a new dated entry. This keeps a human-readable history of the project that any future agent or developer can rely on.

**2. All images must be committed directly to this repository.**
Do not upload images to any external CDN, including Manus's built-in CDN, Cloudinary, or similar services. All image files must be placed in the `/public` directory and committed to GitHub. This ensures images remain under version control, are served directly by Vercel, and are never lost if a third-party CDN account changes or expires.

---

## Architecture & Infrastructure

This project is built using modern, serverless web technologies designed for high performance and zero-maintenance scaling.

* **Framework:** [Next.js 16](https://nextjs.org/) using the App Router.
* **Language:** TypeScript.
* **Styling:** Tailwind CSS v4 plus raw CSS variables in `app/globals.css`.
* **Fonts:** Cormorant Garamond for headlines and Zilla Slab for subtext and supporting content.
* **Hosting:** [Vercel](https://vercel.com/).
* **Deployment:** Continuous deployment is configured. Any push to the `main` branch on GitHub automatically triggers a build and deployment on Vercel.
* **Domain:** `mouldingstl.com` with DNS managed via Cloudflare and pointed to Vercel.

## Brand System

The current visual identity uses the following brand palette throughout the website:

| Role | Name | Hex |
| :--- | :--- | :--- |
| Primary Dark | Saint Louis Navy | `#081828` |
| Primary Light | Moulding Ivory | `#FEFAF1` |
| Primary Accent | Antique Brass | `#B4904E` |
| Secondary Text | Blue Charcoal | `#2E404E` |
| Secondary Neutral | Warm Stone | `#D6D2C6` |

The primary visible logo file currently used by the redesigned site is stored at:

```text
/public/moulding-stl-inverted-logo.webp
```

The current design uses committed site imagery at:

```text
/public/images/placeholders/
```

Most active service and hero images use committed high-resolution imagery documented in `docs/drive-photo-asset-mapping.md`. Earlier Google Drive browser downloads produced small thumbnail-sized files for several categories, so sharper replacement imagery was used where needed. The Contact page intentionally preserves the previously approved fireplace surround image as `/public/images/placeholders/contact-fireplace-surround.jpg`.

## Site Structure

The website is structured as a conversion-focused, multi-page site for a luxury finish carpentry and architectural wood finishes company. The current visual direction is immersive and image-forward, with large editorial hero sections, service photography placeholders, and home page service tiles that link to dedicated individual service pages.

| Page | Route | Purpose |
| :--- | :--- | :--- |
| Home | `/` | Premium landing page with brand positioning, service tiles, customer-experience messaging, ownership details, and consultation form. |
| Services | `/services` | Services hub for all finish carpentry offerings. |
| Luxury & Decorative Moulding | `/services/luxury-decorative-moulding` | Dedicated service page for custom moulding and decorative profiles. |
| Picture Frame Moulding | `/services/picture-frame-moulding` | Dedicated page for wall panel moulding and formal wall treatments. |
| Crown Moulding | `/services/crown-moulding` | Dedicated page for crown moulding and ceiling transition details. |
| Wainscoting & Beadboard | `/services/wainscoting-beadboard` | Dedicated page for premium wall treatments. |
| Chair Rail & Picture Rail | `/services/chair-rail-picture-rail` | Dedicated page for rail details and proportional wall design. |
| Fireplace Mantels & Surrounds | `/services/fireplace-mantels-surrounds` | Dedicated page for fireplace focal point details. |
| Window & Door Casing | `/services/window-door-casing` | Dedicated page for upgraded interior casing. |
| Archways & Entryways | `/services/archways-entryways` | Dedicated page for entry transitions and cased openings. |
| Custom Cabinetry & Casework | `/services/custom-cabinetry-casework` | Dedicated page for tailored cabinetry, casework, and architectural woodwork for the home. |
| Custom Built-ins & Shelving | `/services/custom-built-ins-shelving` | Dedicated page for tailored shelving, storage, libraries, media walls, and built-ins. |
| Gazebos & Pergolas (Archived) | `/services/gazebos-pergolas` | Source content and image records are retained for future restoration; the route returns a noindex 404 and is excluded from visitor-facing navigation, the gallery, and the sitemap. |
| Commercial Manufacturing | `/commercial` | Commercial cabinetry, casework, doors, specialty runs, and architectural woodwork through CKC Woodworks. |
| About | `/about` | Local ownership and company values page for Moulding Saint Louis. |
| Gallery | `/gallery` | Rebuilt visual portfolio organized by uploaded photo filename categories. |
| Contact | `/contact` | Dedicated consultation request page. |
| Picture Frame Moulding Ad Landing Page | `/lp/picture-frame-moulding` | Publicly accessible, noindex/no-follow landing page for Google and Meta ads. It is excluded from site navigation and the sitemap, provides an unobtrusive path back to the full site, and reuses repository-held Picture Frame Moulding images. |
| SEO Dashboard | `/seo-dashboard` | Internal noindex dashboard based on the SEO implementation report for tracking SEO foundations and next actions. |

The gallery page has been rebuilt as a curated, image-forward portfolio organized from uploaded photo filename categories. Active project gallery images are committed under `/public/images/gallery/`, and the `Our Custom Woodshop` collection uses committed CKC shop photography under `/public/images/ckc-woodworks/`; source-to-site mapping is documented in `docs/drive-photo-asset-mapping.md`.

The Commercial Manufacturing page uses user-supplied CKC Woodworks shop photography committed under `/public/images/ckc-woodworks/`. It introduces CKC as Moulding Saint Louis's commercial manufacturing capability and links to the official CKC Woodworks website. The Custom Cabinetry & Casework and Custom Built-ins & Shelving pages also explain how CKC manufacturing capability strengthens the custom residential work available through Moulding Saint Louis.

The Picture Frame Moulding ad page puts its form first on mobile and identifies the consultation as free. It fixes the project type in a hidden input and makes project details optional; name and email remain required. The shared form's default behavior on the rest of the website is unchanged. The page inherits sitewide GA4, Meta Pixel, and lead-source attribution, and uses the same successful-submission tracking and email/Sheets delivery as other forms. Its responsive hero uses Next.js `getImageProps` with a native picture element so the browser selects the applicable photograph.

## Business Positioning

Moulding Saint Louis focuses on high-end moulding, finish carpentry, and quality wood products for St. Louis homes. The company is independently owned and operated in St. Louis. Wood is the primary specialty, but similar or requested materials may be discussed when they fit the design, performance needs, and finish expectations of the project.

The site should maintain a refined, premium, customer-care-focused tone. Preferred language includes terms such as **luxury moulding**, **architectural wood finishes**, **finish carpentry specialists**, **custom wood details**, **clear expectations**, and **exceptional customer care**.

## SEO & Search Visibility

The site includes foundational SEO support for local search visibility in St. Louis. Current SEO files and conventions include:

| SEO Area | File or Location | Purpose |
| :--- | :--- | :--- |
| Sitewide metadata | `app/layout.tsx` | Defines default titles, descriptions, Open Graph and Twitter cards. Canonical and indexing directives belong to real pages so they do not leak into unmatched 404 routes. |
| Page metadata | Individual `page.tsx` files and `pageMetadata()` in `app/data/seo.ts` | Defines page-specific titles, descriptions, canonical URLs, indexing directives, and matching social cards, including site identity and images. |
| Structured data helpers | `app/data/seo.ts` and `app/components/JsonLd.tsx` | Provides JSON-LD for local business, website, services, and breadcrumbs. |
| Sitemap | `app/sitemap.ts` | Generates `https://mouldingstl.com/sitemap.xml` for the homepage, service pages, and supporting pages. |
| Robots | `app/robots.ts` | Allows crawler access and points search engines to the sitemap. |
| Service planning content | `app/data/service-guidance.ts` | Supplies unique search metadata, introductions, and visible planning questions for all ten active residential services. FAQs explain scope and estimate factors without invented prices or promises. |
| Page edit dates | `app/data/page-updates.ts` | Maintains actual significant page-edit dates for sitemap `lastmod`. Update affected routes when content, metadata, links or structured data changes; never advance dates just because a build runs. |
| SEO Dashboard | `app/seo-dashboard/page.tsx` | Presents a manual SEO checklist, keyword targets, and links to Search Console and Analytics. It has no live data connection and remains noindex. |

Google Search Console access to the `mouldingstl.com` domain property was verified on September 7, 2026, and the existing sitemap was submitted and processed successfully with 13 discovered pages. Performance data is available in Search Console. The website dashboard does not fetch that data: its keyword list is a set of targets, not measured rankings. Historical SimilarWeb estimates were unavailable, which does not imply zero visitors.

The sitemap excludes the dashboard and archived service. Its `lastModified` values use manually maintained page-edit dates, not build timestamps. Service pages include visible breadcrumbs, context-specific related services, and matching gallery links. Cabinetry and built-ins link to the CKC shop photos and About page; the shop gallery links back to those residential services. LocalBusiness structured data includes the confirmed Monday–Friday 8am–5pm contact hours and CKC parent organization. The commercial Service identifies CKC Woodworks as its provider.

The November 4 technical SEO changes preserve visible content and layout. Responsive logo hints match the existing rendered dimensions; hero images use eager loading and high fetch priority. Structured data uses the full `1750 Salzman Ave`, `63133` address and CKC's established `https://ckcwoodworks.com/#business` identity. Unknown and archived routes return 404 with noindex, without a homepage canonical or inherited positive indexing directives. See `docs/technical-seo-2026-11-04.md` for verification, redirect configuration and the read-only regression command.

### IndexNow notifications

When a public page changes materially, update its date in `app/data/page-updates.ts`. For a new top-level route, review the public route list in `scripts/indexnow.mjs`. Keep form endpoints, campaign pages and internal tools out.

On relevant pushes to `main`, the read-only GitHub Actions workflow compares dates with the pre-push commit. It waits for the public verification file and changed sitemap dates on mouldingstl.com, checks for an indexable, canonical response, then tells IndexNow about only those URLs. This runs separately from Vercel. The public verification file is not a Bing Webmaster Tools credential.

Run `node --test scripts/test-indexnow.mjs` offline. Run `node scripts/indexnow.mjs` to check the live site without submitting. For a second meaningful edit on the same day, use `node scripts/indexnow.mjs --send /contact` after verifying the release, replacing `/contact` with the updated path. HTTP 202 means key validation is pending. Submission does not ensure indexing.

## Integrations & Data Flow

The contact form uses a secure Next.js serverless API route at `app/api/contact/route.ts`. The form gathers customer details and enriches the message with project type and project location, while preserving the backend payload shape used by the existing Google Sheets integration.

The execution order on every form submission is:

1. **Validate** — Server validates that `name`, `email`, and `message` are present and that the email address is well formed.
2. **Secure the notification email** — Send the full lead and attribution to Tim and Ryan via Resend. Wait for Resend's accepted-message ID before acknowledging receipt to the visitor. The email request has a 10-second timeout.
3. **Confirm promptly, then update Google Sheets** — Next.js `after()` runs the Apps Script call on Vercel after the response, including CRM intake. It continues independently of the visitor's browser, with a 20-second request timeout inside a 60-second function budget. If the save is not acknowledged, send a separate `⚠️ [CHECK SHEETS]` email with the full lead. Check Web Forms before adding manually, since a timeout can hide a successful append.
4. **Handle an email outage** — If email is not acknowledged, wait for a confirmed Sheets save as the fallback before returning success, then retry the same email once using a Resend idempotency key. If neither destination confirms receipt, return an error and keep the visitor's form filled in.

The normal success response means the email provider has accepted the lead; it does not promise inbox delivery or an already-completed spreadsheet save. `after()` is bounded background work, not a durable retry queue: platform termination can still interrupt it. The accepted email provides a recoverable copy if Sheets or CRM processing fails. Spreadsheet appends are not automatically retried because the existing receiver does not deduplicate website submissions. Logs record a reference and timings without lead details. No new service or Apps Script deployment is needed for this flow.

### Google Sheets Integration

Form data is sent to a Google Apps Script Webhook as a JSON POST request.

* **Payload keys:** `name`, `email`, `phone`, `message`, plus the normalized attribution fields documented in `integrations/google-apps-script/README.md`.
* **Requirement:** The Apps Script must be deployed with "Execute as: Me" and "Who has access: Anyone" — otherwise Vercel's server-to-server request will receive a 403.

### Lead Source Attribution

Native Google Ads lead forms use a separate authenticated endpoint, `/api/google-ads-leads`, which forwards to the same Apps Script receiver and `Web Forms` tab. Google continues sending its native lead notification emails; this endpoint does not send extra emails or fire website conversion events. See `integrations/google-apps-script/README.md` for deployment, field mapping and duplicate handling.

`LeadAttribution` captures the initial browser landing visit sitewide. First-party local storage preserves the first observed source and latest identifiable non-direct source within 30 days. The shared contact form attaches this data without adding a visible input. The server bounds the fields and derives a readable lead source for notification emails and the spreadsheet.

Google advertising click markers or explicit Google paid UTMs indicate Google Ads. Meta Ads requires explicit paid campaign tagging; `fbclid` or a Facebook referrer alone is labeled paid/organic unknown. Search-engine referrers indicate organic search as a best-effort inference. Blocked storage, stripped referrers, other devices, and untagged ads may remain unknown; these labels do not reproduce GA4's attribution model. Raw advertising click IDs, arbitrary URL parameters, and referrer query strings are not copied into lead records.

See `integrations/google-apps-script/README.md` for the coordinated deployment order and campaign-tag examples. Run `node --test scripts/test-contact-delivery.cjs scripts/test-lead-attribution.cjs scripts/test-google-ads-leads.cjs scripts/test-crm.cjs` for delivery, attribution and CRM regression tests.

### ChatGPT Ads measurement

Only the production website stores a separate 30-day click cookie for tagged ChatGPT CPC visits with one valid `oppref`. Keep `utm_source=chatgpt&utm_medium=cpc` on the campaign. The contact endpoint reports `lead_created` after a successful handoff if the latest identifiable source is still ChatGPT Ads, the click reference is available and the visitor has not opted out. The submission ID deduplicates retries. No contact fields, page query strings or browser identifiers beyond the ad click reference enter the event. No browser pixel is required.

Run `node --test scripts/test-chatgpt-ads.cjs scripts/test-contact-delivery.cjs` for local checks. The tests use simulated network responses.

To check a new conversion credential in a server environment where it is already configured, run `node scripts/validate-chatgpt-ads.mjs`. It uses the vendor's validation mode without a customer, click reference or stored conversion.

### Email Notifications Using Resend

The [Resend API](https://resend.com/) sends a transactional notification email to the team after every valid submission. The direct API request supports an abort timeout; notification and spreadsheet-alert emails have separate idempotency keys.

* **From Address:** `contact@mouldingstl.com`.
* **To Addresses:** `tim@inlandtide.com`, `ryan@inlandtide.com`.
* **Reply-To:** The visitor's submitted email address, so the team can reply directly from their inbox.

## Environment Variables

The following environment variables must be configured in Vercel, or locally in a `.env.local` file, for the backend to function correctly:

| Variable Name | Description |
| :--- | :--- |
| `RESEND_API` | API key for the Resend account. Used to authenticate the Resend Node.js SDK. |
| `CHATGPT_ADS_CONVERSION_KEY` | Optional production-only secret for ChatGPT Ads conversion reporting. Store in Vercel and redeploy after rotation. Inquiries still work without it. |
| `GOOGLE_SHEETS_WEBAPP_URL` | Full URL of the deployed Google Apps Script Webhook. |
| `GOOGLE_ADS_LEAD_WEBHOOK_KEY` | Production-only secret shared with Google Ads lead form delivery settings and the bound Apps Script property of the same name. Never commit it or expose it to browser code. |

## Getting Started Locally

If you are an AI or developer picking up this project:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/inlandtide/inlandtidewebsite.git
   cd inlandtidewebsite
   ```
2. **Install dependencies:**
   The project uses `pnpm`.
   ```bash
   pnpm install
   ```
3. **Set up environment variables:**
   Create a `.env.local` file in the root directory and add the required variables listed above.
4. **Run the development server:**
   ```bash
   pnpm dev
   ```
5. **View the site:**
   Open `http://localhost:3000` in your browser.

---

*Document prepared for future development context.*
