# Mobile pages: audit and fixes (2026-12-30)

Tested on a local production build. Not committed, pushed or deployed. All pages
are under `/mobile-app-development/`.

## Scores (out of 100)

First score: three reviewers, one shared scale, before the fixes. Second score:
one new reviewer for all nine pages, after the main fixes. Different reviewers
differ by a few points, so only Flutter shows a clear change. The last small
fixes were not scored again.

| Page | First | Second | What limits it |
|---|---|---|---|
| mobile-development | 84 | 87 | About 5,000 words |
| ios-development | 87 | 85 | No native iOS case study |
| android-development | 87 | 86 | No native Android case study |
| cross-platform-development | 87 | 88 | Proof is React Native only |
| flutter-app-development | 48 | 85 | No Flutter case study |
| react-native | 87 | 92 | No named technical author |
| iot-development | 87 | 88 | One project |
| embedded-software-development | 89 | 85 | No embedded project |
| ar-vr-development | 84 | 84 | No AR/VR project |

## What changed

- **Flutter:** new page, `components/services/FlutterDevelopmentPage.tsx`. The old
  one had no main landmark, FAQPage schema, unproven claims and few facts. The
  entry in `content/technologies.ts` now only feeds cards and the sitemap.
- **Mobile:** Apple's April 2027 minimums, US payment options, US age rules,
  wrong statement about websites and the camera, clearer H1, IoT and AR/VR links.
- **iOS, Android:** US payment options, US age rules, Android 15 minimum for
  existing apps, device management, telehealth app added as proof.
- **Cross-platform:** Flutter release rhythm, hybrid apps, IoT and AR/VR links.
- **React Native:** "company" in the H1, Expo SDK advice, accessibility, offline FAQ.
- **IoT:** NB-IoT warning for US buyers, Matter, US and EU security duties, and a
  clear limit on what the fleet project proves.
- **Embedded:** softer capability statement, California device law.
- **AR/VR:** Meta's end of business Quest sales, Android XR, industry links.
- **Overview page:** no longer calls itself "mobile app development company", so
  it stops competing with mobile-development.
- **Shared:** `Bullets` in `LongFormPillar.tsx` can now contain links. The
  Flutter vs React Native description no longer says we build with both.

## Tests

All nine pages: 200, canonical, sitemap and schema correct; 223 links checked
(w3.org blocks automated requests); no sideways scroll at 320, 390, 768 and
1440 px; 0 accessibility violations; no console errors; both forms work
(requests intercepted, nothing sent). Old URLs reach the new ones in one 301.

Lighthouse mobile, one run each: Flutter 66, mobile-development 73 for speed;
100 for accessibility, best practices and SEO. The page appears in 1.2 seconds,
but the browser stays busy for about 1.6 seconds, mostly layout work on a very
long page and the large menu. This comes from the shared template, not one page.

## Owner input needed

1. Proof: a Flutter, native iOS or Android, embedded or AR/VR project, or a demo.
2. A named technical reviewer for these pages.
3. Confirmation that the team delivers Flutter, embedded and AR/VR work as listed.
4. A lawyer's view on the short notes about age rules and device security laws.

## Recheck

- Every two months: React Native versions, Expo SDK
- Every three months: Flutter version and supported phones
- Twice a year: Apple and Google store rules, US payment and age rules, NB-IoT
