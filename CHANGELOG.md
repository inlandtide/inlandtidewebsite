# Changelog

## 2026-12-28 — Conversion connection verified

- OpenAI accepted a validation-only lead event from the production build. Kept the credential check available on demand and restored the regular build command so future releases do not depend on the ads service.

## 2026-12-28 — ChatGPT Ads consultations

- Report accepted consultation requests tied to paid ChatGPT clicks through the server. Keep contact details, project notes and organic referrals out of these reports.
- Documented the separate 30-day cookie and privacy choices. Added checks for consent signals, delivery failures, duplicate submissions and unrelated traffic.

## 2026-12-18 — Search descriptions

- Shortened the home and commercial page descriptions to fit Bing’s recommended range. The sitemap now reflects those two edits.
- Added a check for missing, duplicate or out-of-range descriptions on sitemap pages. Page copy, forms and tracking are unchanged.
- Shortened the commercial search title and aligned it with the service metadata. The SEO check now accounts for the brand suffix in page titles.

## 2026-12-14 — Public profiles and IndexNow

- Identified the residential business in structured data with its own Apple Maps and Facebook links.
- Added a public IndexNow verification file and a separate GitHub release check for new and updated sitemap pages. No changes to the visible site, form routing or analytics.

## 2026-12-14 — ChatGPT Business Hub verification

- Added the public business verification meta tag to the homepage only. Page copy, forms and tracking are unchanged.

## 2026-12-14 — Image discovery, structured data and lead attribution

- The sitemap now lists public gallery originals and page photos. Archived collections, ad landing pages and internal dashboards stay out.
- The homepage uses a WebPage with its actual hero image. Business offers and service pages now use matching identifiers. The business also links to the site's existing address map.
- Consultation emails and the CRM intake payload distinguish paid ChatGPT campaigns from ChatGPT referrals. A paid medium is required. Existing records, forms, data collection and delivery endpoints are unchanged.
- The CRM continues to group ChatGPT referrals with its existing organic ChatGPT source. Paid Meta website inquiries use their own source, separate from instant forms.
- Meta and Google browser tags now check the production hostname before loading, keeping local development and Vercel preview activity out of live reporting. The JavaScript-free pixel is restricted to production builds.
- Analytics counts taps on the business phone link (`phone_link_click`) and the contact or consultation links (`consultation_link_click`) separately from successful submissions. These events add no custom parameters and do not count as leads or calls. Bidding is unchanged.

## 2026-11-24 — Consultation requests with a blank location

- Visitors who leave the location blank and enter an unclear one-word project description now see the clarification prompt before email or CRM delivery. Project type is optional.

## 2026-11-24 — More visible consultation warnings

- The consultation form shows feedback in larger, semibold text on a pale amber background just above the submit button.

## 2026-11-24 — Clarification for unclear consultation requests

- When the location and project details are both a single word and the details do not identify a common service, the form asks for a ZIP code or more detail before sending email or creating a lead. The visitor keeps their draft. Short service requests and the optional details on the picture-frame landing page still work.

## 2026-11-24 — Consultation form spam protection

- The home, contact and picture-frame landing page forms share an offscreen bot trap. The server discards filled traps before email and CRM delivery, and the forms skip conversion tracking for those submissions.
- Vercel Firewall limits consultation POST requests by IP to five per five-minute fixed window per region. A visitor who reaches the limit keeps their draft and sees a retry message and the office phone number.

## 2026-11-04 — Technical SEO and image delivery

- Supply responsive sizes for the existing header, footer and ad-page logos, preserving their CSS dimensions, proportions and appearance while allowing smaller optimized downloads.
- Replace deprecated hero image priority props with eager loading and high fetch priority; the production HTML includes matching high-priority responsive preloads.
- Complete the structured-data address with `1750 Salzman Ave` and postal code `63133`; use CKC's `https://ckcwoodworks.com/#business` identity for the parent company and commercial provider. Keep the visible address unchanged.
- Move canonical/indexing directives to actual pages so unknown and archived service URLs retain true 404/noindex responses without inheriting homepage canonical or conflicting Googlebot directives. Keep the ad page and dashboard excluded from search.
- Update significant sitemap edit dates for the sitewide schema correction and add read-only production-response SEO regression checks. Review startup JavaScript without changing contact delivery, attribution or analytics timing.
- Record the separately configured Vercel `www.mouldingstl.com` permanent 308 redirect to the apex; no Cloudflare change was required.

## 2026-10-13 — Picture Frame Moulding ad landing page improvements

- Make the free consultation explicit in the hero, mobile action bar, and lead form. Keep the installed-and-painted St. Louis promise visible on mobile.
- Put the consultation form before its supporting photo and introduction on mobile so ad visitors reach the inputs directly from every consultation CTA; retain the two-column desktop composition.
- Fix Picture Frame Moulding as hidden project metadata and make the project description optional on this landing page. Keep the general site's default service selector and required description, and preserve the existing email/Sheets payload and success-only GA4/Meta lead tracking.
- Add contact autofill hints, landing-page privacy links, and a working text-message link.
- Serve the existing mobile/desktop hero photographs through one optimized responsive picture so the browser selects the applicable image instead of preloading both. Keep the landing page noindex/no-follow and out of the sitemap.

## 2026-10-13 — Homepage installation eyebrow refinement

- Restyle the “St. Louis Installation Specialists” hero label as an editorial Antique Brass eyebrow with subtle divider rules, removing its filled-box/button appearance while keeping the message prominent above the site title.

## 2026-10-12 — Homepage installation specialist positioning

- Add a prominent Antique Brass “St. Louis Installation Specialists” label above the Moulding Saint Louis hero title. Update the hero supporting copy, homepage metadata description, and promise strip to make expert installation a clearer part of the residential offering.

## 2026-10-07 — Picture Frame Moulding Facebook landing page

- Add a photo-led Picture Frame Moulding landing page at `/lp/picture-frame-moulding` for Facebook ads. Keep it noindex/no-follow, outside the public navigation and sitemap, while retaining a discreet path to the full Moulding Saint Louis website.
- Reuse seven high-resolution repository-held Picture Frame Moulding projects with full compositions preserved. Make installation and painting explicit throughout the landing experience, add high-intent phone and consultation CTAs, and preselect Picture Frame Moulding in the shared lead form so successful submissions retain existing Meta and GA conversion tracking.
- Update the landing page hero headline to “The finishing touch for your home.”
- Replace the split hero with an image-first responsive hero that uses newly supplied Picture Frame Moulding photography in full composition: a dining-room view on desktop and hallway view on mobile. Add the remaining supplied stairway and painted-wall photos to the project gallery.
- Rework the above-the-fold experience into an edge-to-edge photography treatment: make the header transparent over the image, use the painted gallery-wall photo on desktop, and reduce the copy to the service name, installed-and-painted promise, and one consultation CTA.
- Remove the painted gallery-wall photo from the landing page, restore the dining-room image as its desktop hero, and increase conversion paths with consultation and call CTAs after the service benefits and planning process. Strengthen “Start My Project” and the mobile actions with high-contrast Antique Brass and Saint Louis Navy treatments.
- Strengthen the desktop hero consultation and call action hover states with solid Antique Brass/Navy and Navy/Ivory color swaps, plus visible keyboard focus treatments.
- Force every secondary landing-page CTA to use an explicit Navy background and Ivory label on hover, so inherited link color cannot lower legibility for the call and consultation actions below the content sections.

## 2026-10-06 — Homepage hero copy

- Shorten the homepage hero statement to keep the high-end residential scope and CKC Woodworks connection while removing the longer manufacturing-capability and process language.
- Shorten the homepage Experience heading to “Premium finish carpentry should feel cared for.”

## 2026-10-04 — Local SEO and service content

- Add unique installation/design introductions, search descriptions and visible planning questions to the seven remaining active service pages, including Custom Cabinetry & Casework and Custom Built-ins & Shelving. Preserve existing picture frame moulding, crown and wainscoting guidance.
- Improve page-specific titles and descriptions across the homepage, Services, About, Gallery and Contact. Use a shared metadata helper so canonical URLs, Open Graph site identity/images and Twitter cards agree with each page.
- Add service-specific related links and connect cabinetry/built-ins to CKC shop photos and About; link the shop gallery back to residential custom services.
- Link the existing Privacy Policy from the sitewide footer so visitors and crawlers can reach it, and include cabinetry/built-ins in the footer's service description.
- Align service copy and LocalBusiness structured data with Moulding Saint Louis's role as CKC Woodworks' residential arm. Add confirmed contact hours and identify CKC as the commercial service provider, replacing the inaccurate Service `sameAs` relationship.
- Add accurate image descriptions and responsive image sizes on Services, Gallery and Contact. Mention free consultations and confirmed contact hours visibly on Contact, with call/text links.
- Maintain explicit significant page-edit dates for sitemap `lastmod`; do not change dates on every build. Keep the internal dashboard noindex and the archived gazebo/pergola service excluded.

## 2026-10-03 — CKC copy refinements

- Replace direct ownership wording throughout the homepage, About, and Commercial pages with Moulding Saint Louis’s role as the residential arm of CKC Woodworks, including About search/social descriptions.
- Describe the full commercial architectural millwork shop’s equipment, craftspeople, and production capacity in warmer residential language.
- Expand all public client references to Chanel, Clayco, McCarthy, MICDS, Alberici, Energizer, Kendra Scott, BJC, SSM, and more.

## 2026-10-03

- Clarify that CKC Woodworks owns Moulding Saint Louis, with commercial and residential brands sharing one company and a full commercial woodshop.
- Rewrite the homepage Custom Capability section and About/Commercial copy to explain the shared equipment, craftspeople, and production capacity.
- Add CKC’s work for MICDS and Chanel boutiques nationwide as examples of experience brought to residential projects.
- Move Custom Cabinetry & Casework to fourth and Custom Built-ins & Shelving to fifth among service choices in both desktop and mobile navigation.


## [2026-10-02]

### Added
- Launched the Commercial Woodwork page at `/commercial`, introducing CKC Woodworks as the commercial capability of Moulding Saint Louis. Added commercial cabinetry, casework, door, specialty-run, union-shop, and 40+ years of experience messaging, with a direct link to the official CKC Woodworks website.
- Added a Commercial navigation link for desktop, mobile, and footer navigation; added the commercial route to the sitemap and dedicated Service structured data.
- Added the supplied CKC Woodworks shop photography under `/public/images/ckc-woodworks/`, preserving every supplied 4:3 composition and documenting source-to-site mapping.

### Changed
- Moved Commercial Woodwork from the primary navigation into the bottom of the Services lists across desktop, mobile, and footer navigation. Expanded the CKC page to describe how its commercial craftsmanship also strengthens Moulding Saint Louis's residential custom casing, cabinetry, doors, built-ins, specialty trim, and woodwork capabilities.
- Added Custom Cabinetry & Casework and Custom Built-ins & Shelving as dedicated service pages, service-hub entries, homepage `It's all in the details` tiles, navigation items, form choices, Service schema offers, and sitemap routes. Each residential page explains how CKC Woodworks manufacturing capability supports the custom work.
- Renamed the existing CKC page and its service-navigation entry to Commercial Manufacturing, added it as the third new homepage tile, and created a new custom-capability section below the home page Experience section to connect residential custom work with the CKC manufacturing bench.
- Added two repository-held 2048×1536 CKC capability images for the new custom service pages while preserving their full original compositions.
- Added an `Our Custom Woodshop` collection to the public Gallery using all eight previously uploaded CKC Woodworks shop photos, with a direct link to Commercial Manufacturing.
- Updated the homepage hero statement to introduce CKC Woodworks manufacturing capability while preserving the existing concise, customer-care-focused message.
- Updated the Home page Custom Capability section to use the user-selected full-composition CKC Woodworks shop overview photo.
- Moved `Our Custom Woodshop` to the beginning of the public Gallery sequence, making it the lead hero image, first category tile, and first full collection visitors see.
- Added the 1750 Salzman, St. Louis, MO business address to the sitewide footer, Contact page, and LocalBusiness structured data.
- Reordered the homepage `It’s all in the details` grid so Custom Cabinetry & Casework and Custom Built-ins & Shelving occupy the left and center positions of the second desktop row.
- Rebuilt the About page around Moulding Saint Louis’s locally owned St. Louis service, passion for bringing spaces together, and CKC Woodworks manufacturing capability for custom cabinetry, casework, built-ins, doors, and specialty woodwork. Added three full-composition CKC woodshop views, including two elevated shop overviews.
- Corrected the Commercial Manufacturing hero so CKC Woodworks is the sole headline, replacing “Commercial manufacturing built for serious woodwork.” and removing the extra label.

## [2026-10-01] — CRM stages

- Add Needs estimate between consultation and proposal; route On hold and Unresponsive to an editable Inactive tab while preserving stable IDs, notes, amounts and form history.
- Keep inactive leads outside win rate and active pipeline totals, with dashboard counts and optional reactivation reminders; update the lead card, guide and intake deployment.
- Add regression coverage for inactive deduplication, close-date handling and reopening; verify the live stage workflow with isolated test data.

## [2026-09-27]

### Fixed
- Added a keyboard-accessible mobile navigation menu with service, company, gallery, contact, and call links while preserving the desktop header.

## [2026-09-23]

### Changed
- Confirm website inquiries as soon as Resend accepts the notification; continue Sheets and CRM intake after the response using Next.js `after()`, even if the visitor leaves.
- Bound email and Sheets requests, retain a confirmed-spreadsheet fallback during email outages, and send a separate full-lead alert if background storage is not acknowledged. Add private-safe delivery timing logs and email retry idempotency.
- Preserve form entries on failure, validate fields before sending, guard duplicate clicks, and keep analytics errors from hiding a successful submission.
- Add regression coverage for response timing, delayed Sheets writes, integration failures, fallback delivery, attribution and HTML escaping.

## [2026-09-18]

### Added
- Added the user-supplied blue wall-panel project photo to the public Picture Frame Moulding portfolio collection as an optimized JPEG, preserving its full 4:3 composition and source metadata.

## [2026-09-16]

### Added
- Added seven user-supplied project photos to the public Luxury & Decorative Moulding portfolio collection. Converted HEIC/WebP originals to optimized JPEG gallery assets while preserving full image compositions and source metadata.

## 2026-09-13 — Spreadsheet CRM

- Fixed lead-panel saving by registering a submit listener, avoiding a naming collision between the Save button and form handler.

- Verify live archive retention and stage routing; support setup from the script editor and keep new leads beside existing rows despite pre-filled formulas.

- Added a private spreadsheet-bound lead card, automatic intake synchronization, stage-based Won/Lost routing and stable IDs while retaining original form submissions.
- Added live dashboard, follow-ups, owners, milestones, proposal/contract/collected amounts, activity history and CRM guide in the existing workbook; preserved all ten leads and backed up the original workbook.
- Added regression tests for CRM intake, routing, archive preservation and stale-edit protection. Existing lead delivery and email behavior are preserved.

All notable changes to the Moulding Saint Louis website are recorded here. Any AI agent or developer pushing changes to this repository **must** add a brief entry to this file before committing.

---

## [2026-09-13]

### Added
- Connect native Google Ads lead forms to the existing Web Forms spreadsheet through an authenticated webhook. Preserve contact information, city, custom answers, campaign and submission time, with a clear Google Ads Lead Form source label.
- Deduplicate Google lead IDs under the existing script lock, retain receipts for 90 days after manual deletion, and distinguish Google's test payloads from real leads.
- Return retryable errors when storage is unavailable and acknowledge delivery only after Apps Script confirms the save. Keep existing website form handling and Google notification emails unchanged.
- Add integration tests for mapping, authentication, retries, interrupted receipts, test data and website compatibility.

## [2026-09-07]

### Added
- Added invisible first-party lead attribution with a 30-day lookback, preserving the first observed source and last identifiable source across page navigation and direct return visits.
- Added lead source to notification subjects and source/campaign details to emails and the Sheets payload; distinguish tagged Meta ads, Google ad clicks, search referrals, social traffic, and unknown visits.
- Versioned the Apps Script receiver and rollout instructions; target only Web Forms, append attribution after the existing five columns, and treat submitted values as text.
- Added attribution and delivery tests, including blocked storage, expiry, source precedence, email escaping, script errors, and spreadsheet formula protection. Updated the privacy notice to describe actual attribution use.

### Changed
- Require a success receipt from Apps Script before reporting a lead as saved to Sheets; continue email delivery if the spreadsheet fails.
- Added installation-focused titles, descriptions, introductions, and practical planning FAQs for picture frame moulding, crown moulding, and wainscoting; improved service-specific social metadata.
- Added visible service breadcrumbs, related-service links, local service-area context, and links between services and matching gallery sections.
- Removed duplicated brand text from About and Gallery titles and added a text space between the homepage hero title lines.
- Corrected the noindex SEO dashboard to identify its manual data status and unavailable traffic estimates; derive sitemap coverage from the actual route list and link to the reporting tools.
- Removed build-time sitemap modification dates and documented the current Search Console setup. Existing sitemap submitted successfully on September 7 with 13 discovered pages.

## [2026-08-25]

### Changed
- Replaced the Archways & Entryways service hero and Next Step image with the user-selected `window & door casings 2.jpg` asset from the Google Drive Photo Library, preserving its full high-resolution 3:2 composition.
- Added a matching Contact Us tile to the home page `It's all in the details` grid, giving the desktop three-column layout three complete rows while routing visitors directly to the consultation page.
- Archived the Gazebos & Pergolas offering without deleting its source content or image records. The route now returns a noindex 404, and the offering is excluded from all public navigation, service listings, consultation options, gallery categories, sitemap entries, structured data, and public metadata.

## [2026-05-20]

### Added
- Rebuilt the Gallery page from scratch with 40 uploaded project photos organized into service-based collections, restored Gallery navigation, and added gallery image asset documentation.
- Added Meta Pixel `Lead` tracking after successful consultation form submission across all shared contact forms.
- Installed the Meta Pixel base code sitewide with Pixel ID `3892771434365667`.
- Added SEO foundations including page-specific metadata, canonical URLs, Open Graph/Twitter metadata, LocalBusiness JSON-LD, WebSite JSON-LD, Service JSON-LD, breadcrumb JSON-LD, sitemap generation, and robots.txt generation.
- Added a concise SEO implementation report based on available SimilarWeb analytics context.
- Added a live noindex SEO dashboard at `/seo-dashboard` to visualize the report findings, implemented SEO foundations, crawl/indexing links, and next actions.
- Updated browser favicon and touch icon assets to use the Moulding Saint Louis logo.
- Added a keyword rankings section to the SEO dashboard showing target keywords, target pages, and current unverified ranking status until Search Console or a rank tracker is connected.
- Replaced the numeric labels on the home page service tiles with service-specific line icons while preserving the hover inversion treatment.
- Replaced website placeholder imagery with selected assets from the Google Drive Photo Library while preserving the existing Contact page fireplace surround image.
- Replaced low-quality thumbnail-derived site photos with sharper high-resolution imagery and reduced the home page hero title/supporting copy by roughly 25%.
- Reworked the Luxury & Decorative Moulding service page `Best For` section as an editorial design test while leaving other service pages unchanged.
- Applied the editorial `Best For` design to all service pages with service-specific copy and replaced the repeated Next Step image with each service’s own quality image.
- Fixed Request a Consultation dropdown option readability by setting option text to Saint Louis Navy on a light background.
- Replaced the home page hero image with the uploaded high-quality interior moulding photo and optimized it for correct hero scaling.
- Updated the Window & Door Casing service hero with the uploaded high-quality casing photo and documented the forward-looking image quality standard.
- Updated the Luxury & Decorative Moulding service hero to use the uploaded high-quality grey panel moulding hallway photo instead of the prior `finishprimed.jpg` treatment.
- Replaced the second home page photo in the Experience section with the uploaded high-quality moulding lounge photo.
- Updated the Picture Frame Moulding service hero with the uploaded high-quality moulding fireplace photo.
- Updated the Crown Moulding service hero with the uploaded high-quality living room crown moulding photo.
- Updated the Gazebos & Pergolas service hero with the uploaded high-quality pergola photo.
- Updated the Wainscoting & Beadboard service hero with the uploaded high-quality bathroom beadboard photo.
- Updated the Chair Rail & Picture Rail service hero with the uploaded high-quality dining room rail and panel photo.
- Updated the Fireplace Mantels & Surrounds service hero with the uploaded fireplace photo in a correctly sized hero composition.
- Replaced the Fireplace Mantels & Surrounds service hero again with the newer uploaded high-quality fireplace mantel photo.
- Updated the Archways & Entryways service hero with the uploaded entryway photo in a correctly sized hero composition.
- Reprocessed the Archways & Entryways hero as a standard full-bleed service hero so its size and presentation match the other service pages.
- Removed the Desired Timeline field from the Request a Consultation form and related page copy.
- Removed personal owner names from public-facing contact follow-up copy while preserving general team follow-up messaging.
- Added the public phone number `(314) 818-0815` in limited high-intent locations, including the header, footer, contact page, and LocalBusiness structured data.
- Removed the public footer link to the internal noindex SEO dashboard.
- Updated the SEO dashboard keyword rankings section to show verified Google Search Console access for `mouldingstl.com` with current processing/no-query-data status.
- Added license-free placeholder images under `/public/images/placeholders/` for the hero, service tiles, service detail pages, gallery, about, and contact sections.
- Replaced the temporary coming-soon landing page with a full conversion-focused website using the new Moulding Saint Louis brand system.
- Added the new logo asset to `/public/moulding-saint-louis-logo.png` and updated the site to use Saint Louis Navy, Moulding Ivory, Antique Brass, Blue Charcoal, and Warm Stone.
- Added Cormorant Garamond and Zilla Slab as the primary brand fonts.
- Added a services hub and individual service pages for luxury and decorative moulding, picture frame moulding, crown moulding, wainscoting and beadboard, chair rail and picture rail, fireplace mantels and surrounds, window and door casing, and archways and entryways.
- Added About, Process, Gallery, and Contact pages with conversion-focused content and local ownership messaging.

### Changed
- Removed photo-count labels from Gallery category cards and removed collection-number labels from Gallery sections.
- Removed the Gallery page stats strip so the page moves directly from the hero into the visual category cards.
- Reduced the homepage hero spacing between the CTA buttons and the feature row.
- Replaced visible website logos with the uploaded inverted Moulding Saint Louis logo and removed adjacent logo text labels.
- Moved the Contact page `What happens next?` section below the consultation form.
- Removed the public Gallery page and its navigation/sitemap references for now so it can be rebuilt later.
- Updated the desktop homepage hero label to say `Locally Owned & Operated in St. Louis`.
- Updated the home page hero headline to display only `Moulding` above `Saint Louis`, using Moulding Ivory for `Moulding` and Antique Brass for `Saint Louis`, in place of the former luxury wood details headline.
- Increased the home page hero supporting statement size and confirmed the small gold hero eyebrow above the main title is removed.
- Substantially increased the homepage hero brand title size so the stacked `Moulding` / `Saint Louis` mark is visibly larger.
- Updated the home page `Our Work` headline to `It's all in the details` and redesigned the service tiles into a cleaner, readable benefits-style grid.
- Removed pictures from the home page service tiles and added a new `Gazebos & Pergolas` service tile, service route, contact form option, and placeholder image asset.
- Applied the hover inversion effect to all home page service tiles so each uses the normal light tile style by default and switches to the Saint Louis Navy treatment on hover.
- Removed the second sentence from the home page `Our Work` intro copy so it now ends after the service-specialization statement.
- Added and then reverted the temporary `hello word` text before the home page hero supporting statement.
- Refreshed the visual design with a more immersive, image-forward editorial layout while preserving the approved Moulding Saint Louis colors, fonts, sitemap, and service structure.
- Updated the contact form with project type, location, timeline, and customer-experience-focused messaging while preserving the existing backend payload shape.
- Updated contact notification email styling to match the new brand palette and safely escape submitted form content.
- Added a Services dropdown menu in the desktop navigation with links to every individual service page.
- Removed the standalone Process page and its direct navigation links for now.

## [2026-05-18]

### Added
- Added a temporary `hello world` test phrase under the landing page contact form.

## [2026-05-16]

### Added
- Initial Next.js 16 (App Router) project scaffold with TypeScript and Tailwind CSS.
- Coming Soon landing page using brand colors (Deep Espresso, Antique Gold, Aged Cream) and Google Fonts (Playfair Display, Lora).
- Moulding Saint Louis combined logo added to `/public/logo.png`.
- Contact form with fields: name, email, phone, message.
- Serverless API route (`/app/api/contact/route.ts`) to handle form submissions server-side.
- Resend integration: sends transactional notification email to `tim@inlandtide.com` and `ryan@inlandtide.com` on every submission, with the visitor's email mapped to `Reply-To`.
- Google Sheets integration: POSTs lead data to a Google Apps Script Webhook (`GOOGLE_SHEETS_WEBAPP_URL`) before sending the notification email.
- Updated email-always-fires logic: Google Sheets save is now non-blocking. If Sheets fails, the notification email still sends and includes a bold red alert banner in the subject and body warning the team to check the integration.
- `README.md` with full architecture, integration, and environment variable documentation.

## [2026-07-27]

### Fixed
- Added `siteName` ("Moulding Saint Louis") to the homepage `openGraph` metadata block in `app/page.tsx`. The page-level `openGraph` object was overriding the layout-level metadata and dropping the `og:site_name` tag from the rendered HTML, causing Google to fall back to displaying the bare domain name (`mouldingstl.com`) in search results instead of the brand name.

## [2026-07-27b]

### Added
- Google Analytics 4 tag (ID: G-FWKJVE2EMS) added to root layout (`app/layout.tsx`) via Next.js `<Script strategy="afterInteractive">`. Fires on every page across the entire site.

## [2026-07-27c]

### Added
- GA4 `generate_lead` key event fires on successful contact form submission via `gtag('event', 'generate_lead')` in `ContactForm.tsx`. Fires client-side only after the API returns a 200 OK, alongside the existing Meta Pixel `Lead` event.

## [2026-07-27d]

### Added
- New `/privacy-policy` page at `app/privacy-policy/page.tsx`. Covers: information collection, Google Analytics 4, Meta Pixel, log data, cookies, contact form data handling, service providers (Vercel, Resend, Google), security, external links, children's privacy, and policy change notice. Styled to match the site (dark header, cream body, gold accents). Includes breadcrumb JSON-LD and proper metadata with canonical URL.
