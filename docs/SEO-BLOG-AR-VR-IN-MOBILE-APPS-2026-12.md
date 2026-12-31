# Blog: AR and VR in mobile apps (December 31, 2026)

- URL: `/blogs/ar-vr-in-mobile-apps`
- Article: `components/blog/ArVrMobileAppsArticle.tsx`. Shared shell: `components/blog/ArticleParts.tsx`
- Route and share image: `app/blogs/ar-vr-in-mobile-apps/`. Index entry: `content/blogs.ts`
- Status: built and tested on localhost only. Not committed, pushed or deployed.

## Keywords and ownership

- **Primary:** AR in mobile apps (long form: augmented reality in mobile apps). Informational intent.
- **Secondary:** how to add AR to a mobile app, mobile AR development, cross-platform AR development, Flutter AR, React Native AR, ARKit vs ARCore, WebAR vs native AR, AR vs VR vs MR vs XR.
- **Owned by other pages, so not targeted here:**
  - "AR/VR development services" and "AR/VR development company": `/mobile-app-development/ar-vr-development`.
  - "mobile app development company": `/mobile-app-development/mobile-development`.
  - "cross-platform app development services": `/mobile-app-development/cross-platform-development`.
  - "Unity development company": `/technologies/unity`.
- **Search volumes:** none were available, so none are claimed. The search tool showed result lists only: no "People also ask" or autocomplete data.

## Competitor findings (December 31, 2026)

**Pages read:** Clutch (add AR features to your mobile app), Frame Sixty (two guides), Sisgain, Netguru, MobiDev, AppZoro, Newly, a dev.to post, Taazaa, Next Big Technology, plus iFlexion, Imaginovation, LogRocket and Walturn.

**Common problems:**
- Unsourced market-size and device-count figures, some from 2018 to 2021.
- Retired or closed tools listed as current: Sceneform, Meta Spark, Adobe Aero, 8th Wall's hosted platform, HoloLens.
- WebXR recommended with no mention that Safari on iPhone does not support it.
- Flutter and React Native missing, or described as giving full AR access.
- SceneKit named as the iOS renderer (Apple has deprecated it).

**What none or almost none cover:**
- Flutter and React Native routes compared honestly, including package maintenance.
- WebXR on iPhone and the alternatives (AR Quick Look, Scene Viewer, model-viewer, the `model` element).
- Android XR and visionOS handled accurately.
- Backend, content pipeline, asset delivery and analytics.
- Privacy and permissions with the stores' actual rules.
- AR Required vs AR Optional and fallbacks for unsupported phones.
- Maintenance, testing method, accessibility, and one decision framework across all routes.

The strongest competitor is Newly's guide (device minimums, heat, permissions), which covers React Native only and no backend, web or headsets.

## Facts to recheck when updating

All read on December 31, 2026. Links are in the `SRC` object at the top of the article.

| Fact | Watch for |
|---|---|
| Safari on iOS has no WebXR (caniuse through 27.3; WebKit bug 309550). Safari 27 added the `model` element on iOS, iPadOS and macOS | Any Safari release adding WebXR to iPhone |
| WebXR Device API is a W3C Candidate Recommendation Draft (December 4, 2026) | Progress toward Recommendation |
| 8th Wall hosted platform closed February 28, 2026; hosting ends February 28, 2027 | Remove the "due to go offline" wording after that date |
| ARCore Depth: over 85% of active devices as of November 2026 | Google updates this figure |
| ARKit: four tracked images in world tracking; iOS 27 object tracking; SceneKit deprecated since OS 26 | WWDC each June |
| ARCore: 20 images at once, 1,000 per database; Cloud Anchors 1 to 365 days (24 hours with an API key); iOS SDK off CocoaPods since 1.58 | ARCore release notes |
| AR Foundation 6.7 feature table: body tracking, object tracking, meshing and participants on iOS, not Android phones | New AR Foundation versions |
| Unity as a Library limits; empty iOS project 12 to 20 MB | Unity manual changes |
| Unreal: OpenXR for head-mounted devices only; Lumen not on the mobile renderer; Nanite without VR stereo | Each Unreal release |
| Flutter packages: arkit_plugin maintained (iOS only); ar_flutter_plugin and arcore_flutter_plugin last published years ago | New maintained packages |
| ViroReact 3.6 (December 2026) requires React Native 0.88 and the New Architecture | Releases about monthly |
| Meta VRC.Quest.Performance.1: at least 60 fps, 72 Hz or more for interactive apps | Meta store rules |
| Android XR quality guidelines: under 11.1 ms at 90 Hz or 13.8 ms at 72 Hz | Android XR updates |
| HoloLens 2 no longer manufactured; security updates through December 2027 | End of updates |

When facts are rechecked, change `modified`, `modifiedLabel` and `lib/content-dates.json` together.

## Decisions

- **Title and H1:** the proposed title's "Beyond the Screen" stays in the H1. The SEO title names the technologies instead, because the tagline has no search value.
- **Prices:** none. Engine license terms are linked, without figures.
- **Statistics:** no market-size or adoption figures. The only percentages and limits are the vendors' own, linked beside each one.
- **Company experience:** no AR or VR case study is published, and the FAQ says so. The published mobile apps are React Native apps without AR.
- **Examples:** the furniture retailer and the five scenarios are labeled as invented or typical, not client projects.
- **Schema:** BlogPosting and BreadcrumbList only. No FAQPage.
- **Could not be opened:** the Unreal license page blocks automated requests, so the article only says terms differ and links to it.
- **Android renderer:** Google names no replacement for Sceneform. The article mentions Filament as one option without claiming Google recommends it.

## Review

An independent reviewer checked about 110 sourced claims against the live pages and scored the draft 85/100:

| Area | Score |
|---|---|
| Technical accuracy | 23 / 25 |
| Content depth and usefulness | 18 / 20 |
| Search intent and keywords | 11 / 15 |
| On-page SEO and structure | 12 / 15 |
| Internal linking | 9 / 10 |
| E-E-A-T and trust | 8 / 10 |
| Readability and UX | 4 / 5 |

It found no wrong or overstated claims, nine imprecise wordings and five it could not confirm.

Fixes applied after the review:
- Cloud Anchors lifetime, the depth figure's link, the Geospatial wording and the location-permission link.
- ARCore disclosure now says Google supplies wording, not that it sets it.
- Unity app size range and the Android XR frame budget.
- The model-viewer link now points to its documentation.
- Five unsourced generalizations softened.
- SEO title changed, "augmented reality in mobile apps" added to the introduction, and a short section on what carries over from a mobile app to a headset.

The final version was not scored again.

Not done, by choice: merging sections, and naming team roles or timelines.

## Tests (localhost, production build)

- Build passes. URL 200; trailing slash redirects to the canonical URL.
- Title, description, canonical, Open Graph, Twitter card, BlogPosting and BreadcrumbList use the new URL. One H1.
- Listed on `/blogs` and in `sitemap_blogs.xml`. Share image returns a PNG.
- 17 internal links return 200. Of the external links, all open except sites that refuse automated requests (Meta developer pages, w3.org, unrealengine.com, one GitHub rate limit); the reviewer opened those by other means, except the Unreal license.
- No sideways scroll at 320, 390, 768 and 1440 px. No console or hydration errors. Direct `#section` links land on the section.

## Links

- **Service pages:** ar-vr-development, mobile-development, cross-platform-development (each three or more times, with different anchors).
- **Other pages:** `/blogs/native-or-cross-platform-app`, `/blogs/flutter-vs-react-native-architecture`, `/blogs/how-to-publish-an-app`, `/blogs/api-first-development`, `/blogs/how-to-build-an-iot-app`, `/technologies/unity`, four `/resources` guides, the telehealth case study.
- **Inbound:** one line in the related-guides list of each of the three service pages.

## After publishing

1. Owner: confirm the article may go live, then commit and deploy.
2. Request indexing in Google Search Console.
3. Consider contextual links from the AR/VR page's "Phone, web or headset?" and "Unity or Unreal, ARKit or ARCore?" sections to this article.
4. After about four weeks, look at queries with impressions but few clicks.
5. Recheck the facts table in March, June (after WWDC) and September 2027.
