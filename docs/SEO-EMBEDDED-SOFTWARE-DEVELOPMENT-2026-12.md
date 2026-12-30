# Embedded Software Development page: audit and migration (December 30, 2026)

- Old URL: `/services/embedded-software-development` (301, query string kept)
- New URL: `/mobile-app-development/embedded-software-development`, a child of `/mobile-app-development`
- Files: `components/services/EmbeddedSoftwareDevelopmentPage.tsx`, `app/mobile-app-development/embedded-software-development/page.tsx`
- `components/landingPage/EmbeddedSoftwareDevelopment.tsx` (old page) is no longer used by any route. It was not deleted.
- Known limit: the old URL with a trailing slash takes two hops (308, then 301), as on every migrated page. `docs/DEPLOYMENT.md` has an optional nginx rule.

## Scores
One independent reviewer, same scale. Old: production. New: local production build, before the reviewer's fixes; not scored again. These are opinions, not Google scores.

| Category | Old | New |
|---|---|---|
| Technical SEO /20 | 14 | 17 |
| Intent and keywords /15 | 10 | 12 |
| Content /20 | 9 | 16 |
| Technical accuracy /15 | 9 | 12 |
| Internal links and topics /10 | 5 | 9 |
| E-E-A-T and trust /10 | 3 | 5 |
| UX and conversion /10 | 6 | 8 |
| **Total** | **56** | **79** |

Mobile Lighthouse 13.9.1: new page locally 72, 74 and 77; old page in production 67 (one run). The setups differ, so this does not prove a gain.

## Old page weaknesses
| Issue | Why it matters | Impact | Improvement made |
|---|---|---|---|
| About 40 lists of nouns ("Sensors, Displays, Motors") | Could describe any vendor | High | Decisions, trade-offs and one worked example |
| Capabilities listed three times (overview, services, process) | Long, with nothing new to read | High | Each topic appears once |
| No statement about missing embedded proof | Buyers find out in the first call | High | The page says no case study is published |
| Technologies named, never compared | Buyers need help to choose | High | Bare-metal, RTOS and Linux table; Yocto and Buildroot table |
| Nearly all headings were H3 | Hides the structure | Medium | One H2 per topic |
| IoT, edge and cloud sections | Competes with the IoT page | Medium | One paragraph on the boundary, with links |
| "USA", "agency" and "company" repeated | Reads as written for search engines | Medium | Natural wording |
| Updates and security only listed | No sign of expertise | Medium | Signing, checking, rollback, with official sources |
| Internal editing note visible ("Industry-specific claims should always be supported…") | Looks unfinished | Medium | Removed |

## Keywords
- Primary: embedded software development services
- Secondary: embedded software development company, custom embedded software development, firmware development, board support package, device driver, RTOS and embedded Linux development
- Comparison questions seen in Google Autocomplete: "bare metal vs rtos vs embedded linux", "yocto vs buildroot", "rtos vs linux"
- Possible separate pages later, only with proof: embedded Linux development, firmware development services, bare-metal vs RTOS guide
- Other pages: IoT development owns cloud, dashboards and device management. IoT Solutions owns use cases.
- No volume, difficulty or ranking data was available.

## Competitors read
| Company | Strong | Missing |
|---|---|---|
| [Soliton](https://www.solitontech.com/embedded-software-development-services) | Tools and test practice named, recent work | No help choosing an approach, no FAQs |
| [N-iX](https://www.n-ix.com/embedded-software/) | Named experts, client stories, partners | No Zephyr, Yocto or Buildroot; no update detail |
| [Embien](https://www.embien.com/embedded-software-development-services) | Standards (MISRA, AUTOSAR, ISO 26262), BSP work | No bring-up or bootloader detail |
| [Clustox](https://www.clustox.com/services/embedded-software-development) | FAQs on cost, ownership and legacy code | No Yocto, Buildroot, Zephyr or rollback |
| [Innowise](https://innowise.com/services/embedded-software-development/) | Widest list, includes hardware | Service list shown twice, little depth |
| [Embitel](https://www.embitel.com/embedded-software-development-services) | Four project stories, BSP and update work | Focused on automotive |
| [Brilworks](https://www.brilworks.com/firmware-engineering-services/) | Two builds, bootloader and rollback, chip FAQ | No embedded Linux build tools |
| [Nuvation](https://nuvation.com/services/embedded-software/) | Real projects with hardware | Little text for buyers |

"Missing" is based on headings and word searches of each page. eInfochips and Yalantis blocked automated reading.
The gap to these companies is proof, not text.

## Upkeep
Recheck twice a year: Yocto, Buildroot and Zephyr support periods, MCUboot update modes, EU Cyber Resilience Act dates.

## Needs confirmation from the owner
1. That the company has engineers for firmware, drivers, BSPs, RTOS, embedded Linux and bootloaders. The old page offered these services, but nothing in the project shows such work.
2. Test equipment, and how boards are shipped, stored and tested remotely.
3. Chips, boards and RTOS actually used.
4. Coding standard and code checks in use. The page only says they are agreed at the start.
5. An embedded project, engineer name or client quote that can be published. This limits the score most.
