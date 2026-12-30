# Cross-Platform App Development service page: audit, rewrite and migration (December 2026)

## URLs
- Old: `/services/cross-platform-app-development` (301, one hop, query string kept)
- New: `/mobile-app-development/cross-platform-development`
- Earlier path `/cross-platform-app-development/cross-platform-development` (301 to the new URL). The breadcrumb parent is `/mobile-app-development`.
- Known limit: the old URL with a trailing slash takes two hops (308, then 301), as on every migrated page.

## Files
- Page: `components/services/CrossPlatformDevelopmentPage.tsx`, route `app/mobile-app-development/cross-platform-development/page.tsx`
- Redirects: `next.config.ts`. Sitemap and related cards: `content/services.ts`

## Audit of the old page: 49/100 (independent reviewer)

| Old content | Finding | Action |
|---|---|---|
| 50 numbered blocks, 5,000 words | Mostly one sentence and a list of nouns | 17 sections, each answering one buyer question |
| Company, What are services, Custom, iOS and Android, Shared codebase | The same idea five times | Merged into the overview and "What can be shared" |
| Flutter, React Native, Kotlin Multiplatform, .NET MAUI, comparison | Table answered "product requirements" three times; .NET MAUI missing from it | One comparison of all four, linked to official docs, plus a starting point for five situations |
| Six benefit headings | Generic, one line each | Removed; one paragraph on the benefit and its price |
| When to choose, when native is better | Useful but long | Two short lists |
| MVP, Startups, Enterprise | Overlapping | One section with two plans |
| UI/UX, Backend, API, Offline, Device features, IoT | Lists without the platform difference | Device features table (shared part and platform part); short design and backend sections |
| Migration, Native to cross-platform, Legacy | Three versions of one topic | One table of five starting points |
| Testing, Performance, Security | Lists | Table of what is tested once and what is tested on both |
| Store deployment, Maintenance | No facts | Two separate reviews, and support dates for each framework |
| Cost, Timeline | Factors only | Two FAQs and a list of quote factors; no figures |
| Process | Ten bare labels | Eight steps, each with a result |
| Six "why" blurbs | No proof | Six commitments traced to `content/about.ts`, and two published React Native projects |
| 18 FAQs | Many repeated the body | 13 buyer questions |
| Markup | Tables and lists were plain paragraphs; "CTA:" printed as text; description cut off | Real tables, lists and headings; new metadata |

"Since 2014", "120+" and "150+" match `lib/company.ts` and were kept.

## Keyword map

Google Autocomplete shows the first four phrases. No verified volume, difficulty or CPC data was available, so priorities are judgement.

| Keyword | Intent | Priority | Target section | Owner if not this page |
|---|---|---|---|---|
| cross-platform app development services | Commercial | Primary | Title, H1, services | |
| cross-platform app development company | Commercial | Secondary | Why ClickMasters, FAQ | |
| cross-platform mobile app development | Mixed | Secondary | Services | |
| cross-platform application development | Mixed | Secondary | Schema and body wording | |
| cross-platform app development agency | Commercial | Low | Not forced into the text | |
| custom cross-platform app development | Commercial | Supporting | Services | |
| shared codebase app development | Informational | Supporting | What can be shared | |
| Kotlin Multiplatform, .NET MAUI | Informational | Supporting | Framework choice | |
| enterprise cross-platform app development | Commercial | Supporting | MVPs and enterprise | |
| cross-platform app migration, maintenance | Commercial | Supporting | Existing app, Release and upkeep | |
| cross-platform app development process | Informational | Supporting | Process | |
| cross-platform app developers | Mostly jobs and salaries | Not targeted | | |
| iOS and Android app development | Commercial | Not targeted | | `/mobile-app-development/mobile-development` |
| mobile app development company | Commercial | Not targeted | | `/mobile-app-development/mobile-development` |
| Flutter app development | Commercial | Not targeted | | `/mobile-app-development/flutter-app-development` |
| React Native app development | Commercial | Not targeted | | `/technologies/react-native` |
| Flutter vs React Native | Comparison | Not targeted | | `/compare/flutter-vs-react-native` |
| cross-platform vs native app development | Comparison | Not targeted | | `/compare/native-vs-hybrid-vs-cross-platform` |
| cross-platform app development cost | Commercial | FAQ only | | `/cost/app-development-cost` |

There are no Flutter or React Native pages under `/services`. The two technology pages do that job.

## Competitors

| Competitor | URL | Intent | Strengths | Missing | What we do better |
|---|---|---|---|---|---|
| Droids On Roids | thedroidsonroids.com/services/cross-platform-app-development | Hire | Readiness check, proof of concept, named projects | No trade-offs; broad savings claims | What cannot be shared; honest cost answer |
| Infinum | infinum.com/cross-platform-app-development-services/ | Hire | Security, ownership, known clients | Calls cross-platform "hybrid"; thin framework advice | Framework comparison with sources |
| Decode | decode.agency/services/cross-platform-app-development/ | Hire | Case studies, step-by-step migration FAQ | No .NET MAUI or upkeep; says over-the-air updates handle most fixes | Limits of such updates; support dates |
| Netguru | netguru.com/services/flutter-app-development | Hire (Flutter) | Clear result for every phase, case studies | Flutter only | Framework decision before the build |
| Callstack | callstack.com/services/react-native-development | Hire (React Native) | Deep expertise, upgrades, ownership | React Native only | Neutral choice, plain language |
| LeanCode | leancode.co | Hire (Flutter) | Large enterprise projects | Flutter only | Same |
| Very Good Ventures | verygood.ventures/services | Hire (Flutter) | Starts from the client's situation; migration without a freeze | Flutter only | Five migration starting points |
| Cheesecake Labs | cheesecakelabs.com | General | Broad engineering offer | The mobile service address now shows a general page | |
| Propelius | propelius.tech/blogs/cross-platform-app-development-agencies/ | List article | Good questions on testing, release and handover | Not a service page | Answers those questions |
| Avenva | avenvasolutions.com/insights/cross-platform-app-development-companies | List article | Rebuild and support questions | Not a service page | Migration table |
| DesignRush | designrush.com/agency/mobile-app-design-development/cross-platform | Directory | Many agencies | No technical advice | |
| Sidekick Interactive | sidekickinteractive.com/native-mobile-app/cross-platform-app-development-companies/ | List article | | Page blocked automated reading (403), so it was not read | |

They lead on proof: named clients, reviews and numbers. We cannot match that without more published projects.

## Official documentation used
- Flutter: architecture, platform channels, add-to-app, supported platforms, adaptations, testing, Impeller, background work.
- React Native: components, cross-platform implementation, platform-specific code, native platform, existing apps, testing, performance, security, releases, version 0.82.
- Kotlin: Multiplatform overview, stability, platform APIs, expected and actual declarations, existing apps, Compose Multiplatform; Android Developers on Kotlin Multiplatform.
- Microsoft: what .NET MAUI is, supported platforms, platform code, support policy; Xamarin support policy.
- Stores: App Review Guideline 2.5.2, Google Play device and network abuse policy, Expo Update.

## Recheck twice a year
- React Native, .NET MAUI and Flutter support dates and oldest supported systems; store rules on direct updates.

## Independent audits
- Old page: 49/100. New page, first audit: 84/100. Second audit: 82.5/100, by a different, stricter reviewer after the first fixes. The fixes made after it were tested but not scored again.
- Lighthouse on a busy local machine (second reviewer): mobile performance 61 to 62, accessibility, best practices and SEO 100. The iOS page scored 64, so the cause looks like the shared site shell.

## Follow-up fixes after the audits (December 30, 2026)
- Speed: not solved. Skipping the layout of off-screen sections (`content-visibility`) was tried and removed: on phones, links to a section could land in the wrong place (15 of 68 direct links; 0 of 60 without it). Final build, median of three local Lighthouse runs: score 65, blocked time 1,436 ms, largest contentful paint 3.5 s.
- Example project: section `#example` (`components/services/CrossPlatformExample.tsx`) shows a made-up delivery app for "Sarah", with three concept screens. It is labelled as made up and must not be turned into a quote, review or case study.
- Length: four long tables fold on phones and stay open on desktop.
- Unsupported claims removed from the Flutter page, the two mobile comparison pages and the mobile pillar.
- Both forms were filled in and sent with the network call intercepted: correct data, success message shown. No real enquiry was sent.
- Trailing slash: nginx rule written in `docs/DEPLOYMENT.md`, not installed.

## Needs facts from the owner
- Whether ClickMasters has delivered Flutter, Kotlin Multiplatform or .NET MAUI apps. The page says no case study is published for them.
- Store links, screenshots or client quotes for the two React Native projects.
- Who works on cross-platform projects.
