# Mobile App Development service page: migration and rewrite (December 2026)

## URLs
- Old: `/services/mobile-app-development` (301, one hop, query string kept)
- New: `/mobile-app-development/mobile-development`
- Overview page: `/mobile-app-development` (unchanged except its link to the new page)
- Known limit: the old URL with a trailing slash takes two hops (308, then 301). This is the same for every migrated page. A one-hop rule has to be added in nginx.

## Files
- Page: `components/services/MobileDevelopmentPage.tsx`, route `app/mobile-app-development/mobile-development/page.tsx`
- Redirects: `next.config.ts`. Sitemap and related cards: `content/services.ts`
- Store rules on the page were checked on 2026-12-30. Recheck twice a year (`STORE_RULES`).

## Keywords
- This page: "mobile app development company". Overview page: "mobile app development services".
- Secondary: mobile application development services, custom mobile app development, iOS and Android app development, native vs cross-platform app development, mobile app maintenance.
- Chosen from the old page, Google Autocomplete and competitor pages. No volume or difficulty data was available.
- Links with the words "mobile app development services" go to the overview page.

## Audit of the old page
- About 2,085 words, sections marked as H3, repeated FAQs, generic template sections.
- Removed because we have no evidence: retention wording, "HIPAA-compliant messaging", "HIPAA-ready", "physical device matrix", "resubmissions until approval", "TestFlight builds from the first month", "two-week sprints", "CI/CD ships in days", and the advice that cross-platform is right for most business cases.
- Not present in the version we replaced: 500+ clients, 98% retention, 24/7 support, price figures, `[X%]` placeholders.

## Competitors
- Read: mobileappdevelopment.pk, Netguru, Intellectsoft, Simform, NIX United, Toptal, Mobisoft Infotech, Appinventiv.
- Could not be opened: DevIntek, ScienceSoft, thoughtbot, BairesDev, Koombea, STRV.
- Gaps this page covers: whether an app is needed, store rules and rejection, account deletion, who owns the store accounts, billing rules for digital goods, offline conflicts, mobile security by MASVS area.

## Owner to confirm or decide
- The overview page also uses "mobile app development company" in its description, hero and one H2. Changing those to "services" would separate the two pages better.
- A published Flutter or native case study would strengthen the evidence section.
- `/compare/native-vs-hybrid-vs-cross-platform/` opens by saying cross-platform is the default for business apps. That contradicts the neutral advice on this page.
- Contact form placeholders (`app/contact/contact-form.tsx`) have low contrast on every page.

## Independent audits
- First audit: 76/100. Second audit, by a different reviewer after fixes: 86/100. The fixes made after the second audit were tested but not scored again.
