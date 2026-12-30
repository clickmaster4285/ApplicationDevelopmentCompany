# IoT Development page: audit and migration (December 30, 2026)

- Old URL: `/services/iot-development` (301)
- New URL: `/mobile-app-development/iot-development`, a child of `/mobile-app-development`
- Files: `components/services/IotDevelopmentPage.tsx`, `app/mobile-app-development/iot-development/page.tsx`
- `components/landingPage/IoTDevelopment.tsx` (old page) is no longer used by any route.

## Scores
One independent reviewer, same scale. Old: production. New: local build, before the reviewer's text fixes; not scored again.

| Category | Old | New |
|---|---|---|
| Technical SEO /20 | 11 | 16 |
| Intent and keywords /15 | 9 | 13 |
| Content /20 | 10 | 16 |
| Technical accuracy /15 | 9 | 13 |
| Internal links and topics /10 | 6 | 9 |
| E-E-A-T and trust /10 | 3 | 7 |
| UX and conversion /10 | 5 | 8 |
| **Total** | **53** | **82** |

Mobile speed: production old page 60 and 65 (two runs); new page locally 63 (median of three), LCP 3.5 s, blocked time 1.7 s. No real difference.

## Old page weaknesses
| Issue | Why a problem | Impact | Improvement |
|---|---|---|---|
| Lists of nouns | Could describe any vendor | High | Decisions, trade-offs, examples |
| No project or quote | Claims without proof | High | Fleet case study |
| 41,255 px tall on a phone | Buyers do not reach the answers | High | Cut, fold, contents list |
| Slow response on phones | Blocked 1.7 to 2.1 s | High | Not solved, shared by the whole site |
| One H2 above 50+ H3s | Hides the structure | Medium | One H2 per topic |
| Security, offline, updates only listed | No sign of expertise | Medium | Explain failures, cite sources |
| Embedded, AI, analytics repeated | Competes with sibling pages | Medium | Short summary and link |
| Hardware responsibility unclear | Buyers may expect devices | Medium | Table of who does what |
| Low text contrast | Hard to read | Medium | Fixed |

## Keywords
- Primary: IoT development services
- Secondary: IoT development company, IoT software/application development, IoT device integration, IoT device management, IoT dashboards, IoT cloud and backend
- Questions: cost, duration, existing devices, AWS or Azure, MQTT, edge computing, lost connection, ownership
- Other pages: "IoT solutions" and use cases on `/solutions/iot-solutions`; firmware, RTOS, drivers on `/mobile-app-development/embedded-software-development`; smart manufacturing in resources
- The only volume figure available is an older Keyword Planner import in the project (500 a month for the primary keyword). It was not rechecked.

## Competitors read
| Company | Strong | Missing |
|---|---|---|
| [Toptal](https://www.toptal.com/services/technology-services/iot-development-services) | Brand, client logos | Protocols, updates, FAQs |
| [Cubix](https://www.cubix.co/iot-development-services/) | Protocols, three cases | Provisioning, update detail |
| [Softura](https://www.softura.com/internet-of-things/) | Lifecycle, ERP/MES links, certificates | Case studies, security detail |
| [ScienceSoft](https://www.scnsoft.com/iot) | Best set of cases | Protocols, updates |
| [Softeq](https://www.softeq.com/internet_of_things) | Hardware and certificates | Updates, provisioning |
| [Itransition](https://www.itransition.com/iot) | Protocol table, roadmap | Updates, provisioning |
| [WebbyLab](https://webbylab.com/iot/) | Timelines, FAQs | Criteria for custom or ready-made |
| [SumatoSoft](https://sumatosoft.com/services/iot-development) | Deepest page: offline, updates | Device keys, cloud account ownership |

## Upkeep
Recheck twice a year: AWS Greengrass and Azure IoT statements, NIST link.

## Needs facts from the owner
Whether discovery and the proof of concept are paid; IoT platforms and protocols used in production; project lead (name and role); US working hours; whether Zigbee or Thread work is wanted.
