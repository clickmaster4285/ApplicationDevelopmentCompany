# Blog: How to publish an app (December 30, 2026)

- URL: `/blogs/how-to-publish-an-app`
- Article: `components/blog/PublishAppArticle.tsx`. Checklist: `components/blog/AppReleaseChecklist.tsx`
- Route and share image: `app/blogs/how-to-publish-an-app/`. Index entry: `content/blogs.ts`

## Why this topic

- Google suggests many different searches around it: app store / google play / play store, "for free", review time 2026, 12 testers 14 days, rejection reasons / spam / appeal, publish a Flutter app, without a Mac, apps made with AI tools. No search volumes were available, so none are claimed.
- It suits six of the nine mobile services, and no page on the site covered it.
- Store rules change often. Many competing guides were vague or out of date, so correct, linked facts are the advantage.

Rejected topics: mobile app vs web app (overlaps the compare pages), app development process (very crowded), IoT protocols and app timelines (narrower interest).

## What competing pages usually lack

Waiting times from Apple and Google added up; who the 12-tester rule applies to; Apple's rejection figures; the current required iPhone screenshot size; copyable reviewer notes and reply; 2027 deadlines; a checklist that adapts to the app.

## Facts to recheck when updating

All read on December 30, 2026. Links are in the `APPLE` and `GOOGLE` lists at the top of the article.

| Fact | Next change |
|---|---|
| Apple: Xcode 26 or later; iOS 13 minimum | April 2027: iOS 27 SDK, iOS 15 minimum, iPhone Duo screenshots for iOS 27.1 SDK |
| Google: target Android 16; existing apps Android 15 | Usually every August |
| 12 testers, 14 days in a row, personal accounts created after November 13, 2023 | Google lowered this from 20 before |
| Apple 2025: 9,100,620 reviewed, 2,093,244 rejected (23.0%) | New report expected in spring 2027 |
| Android developer verification | Worldwide during 2027, date not given |

When rules are rechecked, change `MODIFIED`, the visible date and `lib/content-dates.json` together.

## Decisions

- Store fees are described without figures, following the site rule. Many readers search for them, so this may cost some traffic.
- "About four weeks" is our own sum: 14 days + up to 7 + up to 7.
- No FAQPage or HowTo schema. `BlogPosting` and `BreadcrumbList` only.
- No client results or invented examples presented as real. The cleaning company is labelled as an example.

## Review

An independent reviewer scored the first draft 81/100 and found nine errors, including managed publishing on a first release, the order of Google's steps and the D-U-N-S wait. Each was checked on the official page and corrected. One suggestion (a 24-hour delay after release) was left out because it was not on Apple's page. The final version was not scored again.

## Links added to the article

`/mobile-app-development/`: mobile-development, ios-development, android-development, cross-platform-development, flutter-app-development, react-native.

## After publishing

1. Request indexing in Google Search Console.
2. After about four weeks, look at the queries with impressions but few clicks, and improve the matching section.
3. Recheck the facts in April and August 2027.
