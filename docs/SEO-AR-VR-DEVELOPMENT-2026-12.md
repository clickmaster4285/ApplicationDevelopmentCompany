# AR/VR development page: audit, research and migration (2026-12-30)

- Old URL: `/services/ar-vr-development`
- New URL: `/mobile-app-development/ar-vr-development`
- Page: `components/services/ArVrDevelopmentPage.tsx`
- Status: built and tested on localhost only. Not committed, pushed or deployed.

## 1. Scores

An independent reviewer scored both versions on the same scale. The new page was
scored **before** the last fixes and was not scored again afterward.

| Area | Max | Old (production) | New (localhost) |
|---|---|---|---|
| Technical SEO | 20 | 12 | 18 |
| Search intent and keywords | 15 | 9 | 13 |
| Content quality | 20 | 7 | 17 |
| Technical accuracy | 15 | 10 | 12 |
| Internal linking | 10 | 5 | 9 |
| E-E-A-T | 10 | 3 | 5 |
| UX | 10 | 4 | 8 |
| **Total** | **100** | **50** | **82** |

## 2. Weaknesses of the old page

| Issue | Why it matters | Impact | Fix |
|---|---|---|---|
| Two H2s over dozens of H3s | Structure does not show the main topics | High | 16 clear H2s, H3s below them |
| Long lists of nouns, little explanation | Does not help a buyer decide | High | Decision tables with trade-offs |
| No comparison of devices, engines or toolkits | Buyers search for these | High | Phone/web/headset, Unity/Unreal, ARKit/ARCore/AR Foundation, OpenXR |
| Same phrases and "USA" repeated | Reads as keyword stuffing | High | Terms used only where they fit |
| Capability implied, no proof, gap not stated | Weak trust | High | States that no AR/VR case study is published |
| Nothing on comfort, safety or accessibility | Decides whether staff use the app | Medium | Own section with Meta and W3C sources |
| No technical sources | Claims cannot be checked | Medium | Links to official documentation |
| No detail on 3D assets or performance | Often the largest part of the work | Medium | Asset steps and a frame-rate budget |
| FAQPage schema | Rich results are limited to government and health sites | Low | Removed; the visible FAQ stays |
| URL not under its pillar | Breadcrumb and URL disagree | Medium | Moved, one 301 |

## 3. Keywords

No search volumes were available. The terms come from Google Autocomplete and
from the wording of ranking pages.

- Primary: AR/VR development services
- Secondary: AR/VR development company, AR/VR app development services,
  augmented reality development services, virtual reality development,
  XR development services, VR training development
- Questions covered: AR or VR, ARKit vs ARCore, Unity vs Unreal, AR Foundation
  vs ARCore, WebAR vs app, cost (no figures), motion discomfort

## 4. Competitors read

| Page | Strong at | Missing, covered by us |
|---|---|---|
| Nomtek | Case studies, prototyping FAQs | WebAR, OpenXR, performance, comfort |
| Treeview | Large named clients | Almost all buyer guidance |
| Gravity Jack | Long history, projects | Technical detail |
| VR Vision | VR training, device management | AR, engine choice |
| 4Experience | Sectors, testimonials | Technical detail |
| Innowise | Breadth, projects | WebXR, OpenXR, comfort, asset detail |
| Frame Sixty (guide) | Costs, headsets, engines | A service offer |

Their advantage is proof: real projects, video and client names. Text cannot
close that gap.

## 5. Topic ownership and links

| Page | Owns | Link |
|---|---|---|
| This page | AR/VR/MR services, device and engine choice | |
| `/technologies/unity` | Unity development company | Both ways |
| `/mobile-app-development/mobile-development` | General mobile apps | From here |
| `/mobile-app-development/ios-development` | iOS apps | Both ways |
| `/mobile-app-development/android-development`, `/mobile-app-development/cross-platform-development` | Android, cross-platform | From here |
| `/mobile-app-development/iot-development` | Connected devices | From here |
| `/web-development/api-development`, `/web-development/web-application-development` | API, web apps | From here |

There is no game development page. The page says it builds business
applications, not entertainment games.

## 6. Changed for the move

- Two 301 rules in `next.config.ts` (www and non-www); old branch removed from
  `app/services/[slug]/page.tsx`
- Links in `AppServices`, `CustomApplicationDevelopment`,
  `MobileAppDevelopmentPillar`, `IosDevelopmentPage` and `lib/pillars.ts`
- One new link on the Unity page (`content/technologies.ts`)
- Sitemap entry (`content/services.ts`), `lib/content-dates.json`,
  `public/llms.txt`, nginx note in `docs/DEPLOYMENT.md`
- `components/landingPage/ARVRDevelopment.tsx` is no longer used; not deleted

## 7. Tests (localhost, production build)

- New URL 200. Old URL one 301 to the new URL, query string kept, www too
- Old URL **with** a trailing slash: 308, then 301. The nginx rule in
  `docs/DEPLOYMENT.md` makes it one hop; it is untested on the server
- Canonical, title, description, Open Graph, Twitter, breadcrumb and JSON-LD
  use the new URL; the services sitemap lists it
- 51 links checked. All open; xapi.com refuses some automated requests
- No sideways scroll at 320, 390, 768 and 1440 px; no console or hydration
  errors; 0 axe violations at 390 and 1440 px
- Both forms block empty input and send the right data. Requests were
  intercepted, so no real enquiry was sent
- Lighthouse mobile (one run, before the last text fixes): performance 80,
  accessibility 100, best practices 100, SEO 100

## 8. Needs the owner's confirmation

1. The team can deliver the listed services: mobile AR, WebAR, VR and mixed
   reality, VR training, 3D asset preparation.
2. Which engines and headsets the team has really used. Name them on the page
   only with proof.
3. Whether a demo, video or project can be shown, and a named technical reviewer.
4. "We build business applications, not entertainment games."
5. Unity page: "Unity engineers who join your existing team" (existing text).

## 9. Recheck twice a year

AR Foundation platform table, WebXR on iPhone, Meta's frame-rate rule
(VRC.Quest.Performance.1), HoloLens 2 support end, Unity plan for Vision Pro.
