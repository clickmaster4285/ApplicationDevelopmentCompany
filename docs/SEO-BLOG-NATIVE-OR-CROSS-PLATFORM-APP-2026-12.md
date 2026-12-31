# Blog: Native or cross-platform? (December 31, 2026)

- URL: `/blogs/native-or-cross-platform-app`
- Article: `components/blog/NativeOrCrossPlatformArticle.tsx`. Shared shell: `components/blog/ArticleParts.tsx`
- Route and share image: `app/blogs/native-or-cross-platform-app/`. Index entry: `content/blogs.ts`

## Keywords and ownership

- **Primary:** native or cross-platform app. The intent is deciding how to choose, not buying.
- **Secondary:** how to choose between native and cross-platform, when to use native app development, native vs cross-platform pros and cons, Flutter vs React Native vs Kotlin Multiplatform, Swift vs Kotlin, migrate native app to cross-platform.
- **Owned by other pages, so not targeted here:**
  - "native vs cross-platform app development": the Mobile development page uses it as an H2.
  - "native vs hybrid vs cross platform" and "flutter vs react native": the /compare pages.
  - "… app development services": the iOS, Android and cross-platform service pages.

  The article links to all of them.
- **Search volumes:** none were available, so none are claimed.

## Competitor findings (December 31, 2026)

**Ranking pages reviewed:** kotlinlang.org (native-and-cross-platform), expo.dev (choose a mobile stack), Netguru, NIX United, Uptech, CircleCI, Droids On Roids, Built In, a dev.to post, Microsoft Power Apps and Simform.

**Common problems:**
- Unsourced cost and code-reuse percentages (30–40%, 70–95%).
- React Native described with the old "bridge", or as compiling JavaScript to native code.
- Flutter rendering described inaccurately.
- Xamarin listed as current.
- Old data on pages marked as updated.

**What none of them cover:**
- Liquid Glass as a decision factor.
- Google Play's 16 KB page-size rule.
- Yearly store rules as a maintenance cost.
- OTA update rules stated neutrally.
- How to migrate an existing native app.
- Scenario-based recommendations.

## Facts to recheck when updating

All read on December 31, 2026. Links are in the `SRC` object at the top of the article.

| Fact | Watch for |
|---|---|
| App Store uploads need Xcode 26 and target iOS 13 or later; Xcode 27 / Swift 6.4 current | Apple's next minimum, usually announced for spring. No 2027 date was official yet |
| The Liquid Glass opt-out key is ignored with the iOS 27 SDK | The next design changes at WWDC |
| Google Play: target API 36 since Aug 31, 2026; 16 KB pages required for updates from Feb 1, 2027 | The next target level, usually each August |
| Flutter 3.50 (Nov 2026), iOS 15 / API 24 minimums; Liquid Glass issue 170310 open; Cupertino now in the `cupertino_ui` package | Quarterly releases; Liquid Glass support |
| React Native 0.89 (Dec 2026), the only architecture since 0.82, Hermes V1 default since 0.84; three latest minors supported | Releases roughly every two months |
| KMP and Compose Multiplatform stable on iOS; Swift export beta in Kotlin 2.5 | Swift export reaching stable |

When facts are rechecked, change `modified`, `modifiedLabel` and `lib/content-dates.json` together.

## Decisions

- **Prices:** none. Cost is described through its drivers, with a free written quote. No percentages anywhere, and the article says why.
- **Company experience:** only what the site already states. The published mobile apps (telehealth, fleet driver app) are React Native, and there is no native or Flutter case study. The FAQ says this openly.
- **Scenarios:** labeled as typical situations, not client projects.
- **Schema:** BlogPosting and BreadcrumbList only. No FAQPage.
- **Liquid Glass in React Native:** no official statement exists, so the article only says screens built from system controls pick up system styling. It does not say "automatic".
- **16 KB for Flutter:** no official version claim exists, so the article relies on Google's own rule.

## Review

An independent reviewer checked about 55 sources and scored the draft 89/100:

| Area | Score |
|---|---|
| Accuracy | 92 |
| Depth | 93 |
| SEO | 84 |
| Readability | 84 |
| Trust | 94 |

It found no rule violations.

Fixes applied:
- **Cupertino:** the package is now separate. The draft said it was moving.
- **KMP migration:** the wording now matches the sources.
- **expect/actual:** described precisely.
- **React Native and Liquid Glass:** removed an unverifiable "no statement" claim.
- **Mac requirement:** softened, because cloud build services exist.
- **Play exception:** now uses the policy's exact wording.
- **React Native support:** now "three latest minor versions", with the release posts linked as evidence of the cadence.
- **Smaller nuances:** 16 KB, platform views, Android Auto, and the iOS 13 date.

Also added:
- glosses for JSI, Pigeon and expect/actual;
- the exact keyword in the short-answer title;
- a corrected read time (20 min).

The final version was not scored again.

## Links

- **Service pages:** ios-development, android-development, cross-platform-development (each 2 or more times).
- **Other pages:**
  - `/compare/native-vs-hybrid-vs-cross-platform/` and `/compare/flutter-vs-react-native/`
  - `/blogs/how-to-publish-an-app` and `/blogs/how-to-modernize-legacy-systems`
  - `/resources/security-compliance/third-party-dependency-risk/` and `/resources/qa-testing/mobile-app-testing-devices/`
  - the telehealth case study

## After publishing

1. Done (owner asked to fix remaining issues, December 31, 2026): the iOS, Android and cross-platform service pages link to the post in their related-guides lists. The H1 was shortened to "Native or Cross-Platform App? How to Choose for iOS and Android". "EAS Update" was renamed to "Expo Update" to match Expo’s docs.
2. Request indexing in Google Search Console.
3. After about four weeks, look at queries with impressions but few clicks, and improve the matching section.
4. Recheck the facts table in April, June and September 2027.
