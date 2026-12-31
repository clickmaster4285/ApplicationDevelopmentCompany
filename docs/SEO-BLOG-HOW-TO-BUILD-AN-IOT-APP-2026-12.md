# Blog: How to build an IoT app (December 31, 2026)

- URL: `/blogs/how-to-build-an-iot-app`
- Article: `components/blog/BuildIotAppArticle.tsx`. Shared shell: `components/blog/ArticleParts.tsx`
- Route and share image: `app/blogs/how-to-build-an-iot-app/`. Index entry: `content/blogs.ts`

## Why this topic

- The owner asked for one deeply researched article that links only 2–3 service pages, instead of a cluster of 9 posts. The 9 drafts were deleted.
- "How to build an IoT app" covers the whole product (device, connectivity, cloud, phone app). It supports three service pages without competing with their main keywords.
- Primary keyword: how to build an IoT app. Secondary keywords: IoT app development process, IoT app architecture, connect IoT device to mobile app, IoT device provisioning, IoT OTA firmware updates, IoT security requirements.
- No search volumes were available, so none are claimed.

## What competing pages usually lack

The ranking pages are mostly agency listicles (decode.agency, scand, stormotion, zazz, instinctools, sidekickinteractive, designrush). Netguru's is the strongest technically. Typically they:

- give cost figures without sources;
- still recommend Google Cloud IoT Core, which was retired in 2023;
- skip retired AWS and Azure services;
- skip device onboarding and claiming, and factory identity;
- skip iOS 18 and Android 12/17 permission changes;
- have no US regulation section (FCC, Cyber Trust Mark, California SB-327) and no EU CRA dates.

The article covers all of these, with a link to the primary source.

## Facts to recheck when updating

All read on December 31, 2026. Links are in the `SRC` object at the top of the article.

| Fact | Watch for |
|---|---|
| US Cyber Trust Mark: ioXt selected April 2026; FCC Public Notice DA 26-1162 (October 2026) seeking comment | Label launch and first labeled products |
| EU CRA: reporting from Sep 11, 2026, full application Dec 11, 2027 | Harmonised standards. RED 2022/30 is replaced by 2026/339 from Dec 11, 2027; update that row then |
| Matter 1.6 (June 17, 2026; 1.6.1 reported in September) | Matter 1.7 |
| Android 17 local network permission; iOS 26 Wi-Fi Aware | Android 18 and iOS 27 (expect changes every summer and fall) |
| Azure IoT Central (no new apps from Sep 23, 2026; existing apps until Sep 20, 2029); IoT Edge 1.6 LTS | Further Azure IoT retirements |
| AWS IoT Analytics and IoT Events retired; their notice pages now return 404, so they are named without links | Any further AWS IoT service changes (FleetWise) |
| ETSI EN 303 645 V3.1.3; NIST IR 8259 Rev. 1 (April 2026) | New versions |
| AT&T NB-IoT exit (Nov 2024); Verizon still lists NB-IoT | Verizon changes |

When facts are rechecked, change `modified`, `modifiedLabel` and `lib/content-dates.json` together.

## Decisions

- **Service links:** only three, at the owner's request: iot-development (primary), embedded-software-development and mobile-development. The only other internal links are the fleet case study and /blogs/how-to-publish-an-app.
- **Cost:** no prices, following the site rule. The cost section lists cost drivers and offers a free written quote.
- **Experience:** the fleet case study is the only first-hand IoT example. It is described exactly as `content/case-studies.ts` records it: existing devices via the Samsara API and ELDs, no firmware. Everything else is labelled as an example, and recommendations are marked as ours.
- **Schema:** `BlogPosting` and `BreadcrumbList` only. No FAQPage or HowTo.
- **Author:** the author stays the Organization. A named author or reviewer was suggested, but no real person with credentials was provided, and inventing one is not allowed.
- **Business readers:** steps 3, 5 and 6 start with a short "What this means for you" note.

## Review

An independent reviewer checked the claims against the primary sources and scored the draft 86/100:

| Area | Score |
|---|---|
| Accuracy | 90 |
| Depth | 93 |
| SEO | 85 |
| Readability | 76 |
| Trust | 82 |

It found two errors, both corrected:

- FCC rules do allow pre-orders, with a required notice; what is banned before authorization is delivery.
- Cellular radios are not Part 15 devices.

Also corrected:

- The AccessorySetupKit "exempt" wording.
- "Wi-Fi Aware certified accessories", changed to paired accessories.
- The background-connection overstatement.
- The California SB-327 safe-harbor wording.
- Five citations that pointed to a page without the claim: the AWS connection duration, Azure IoT Operations, the NEHotspotConfiguration capability, the RED amended date and Google's IoT Core guidance.
- Unsupported "most/many" phrasing.

The final version was not scored again.

## Second brief (same day)

A second brief asked for one article combining IoT, Embedded and Mobile under "How to build a connected smart device". That is the same topic and the same services as this article. A separate post would duplicate it and split ranking signals. So this article was extended instead.

Added:
- a responsibilities table for embedded, cloud and app work, and the shared message contract (MQTT 5 user properties and message expiry);
- a worked leak-sensor data flow, labelled as an illustration;
- hardware interfaces and drivers (Zephyr device model);
- a bare metal vs RTOS vs embedded Linux table;
- when a gateway is needed (Greengrass, the IoT Edge transparent and translation patterns), and devices that should not stay connected;
- the backend API between the cloud and the apps (AWS IoT rules);
- firmware and app version compatibility;
- a phased workflow table from prototype to production;
- a table of common integration failures.

Title changed to "How to Build an IoT App: Firmware, Cloud and Mobile App Guide". H1 changed to "How to Build an IoT App: From Embedded Firmware to the Cloud and Your Phone". The slug is unchanged. The new claims were checked against the linked pages; the gateway and Greengrass wording was corrected to match them. The extended version was not re-scored by the independent reviewer.

## Links added to the article

- `/mobile-app-development/`: iot-development, embedded-software-development, mobile-development.
- Also: `/case-studies/logistics-fleet-management-platform`, `/blogs/how-to-publish-an-app`, `/blogs/api-first-development`, `/blogs/mvp-to-full-product`, `/resources/software-engineering/offline-first-mobile`.

## After publishing

1. With the owner's approval, add a link to the post from the IoT and Embedded service pages. Until then it has no inbound links from the content of other pages.
2. Request indexing in Google Search Console.
3. After about four weeks, look at queries with impressions but few clicks, and improve the matching section.
4. Recheck the facts in the table above in June and September 2027, and when the Cyber Trust Mark launches.
