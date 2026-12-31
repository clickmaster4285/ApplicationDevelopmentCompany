// Blog article: how to build an IoT app (/blogs/how-to-build-an-iot-app).
//
// Keyword ownership: "how to build an IoT app" (+ IoT app development process,
// IoT app architecture, connect an IoT device to a mobile app, IoT device
// provisioning, IoT OTA updates). Informational. The service pages keep their
// terms: /mobile-app-development/iot-development ("IoT development services"),
// /mobile-app-development/embedded-software-development (firmware, RTOS) and
// /mobile-app-development/mobile-development ("mobile app development company").
// Only those three service pages are linked, by owner request (December 31, 2026).
//
// Claims policy: every platform, OS and regulatory fact was checked on the
// linked primary page on December 31, 2026. Version-sensitive facts carry "as of
// December 2026". No prices (site rule), no market statistics, no company
// experience beyond content/case-studies.ts: the fleet project integrated
// existing vehicle devices; we did not build devices or firmware.
// Research record: docs/SEO-BLOG-HOW-TO-BUILD-AN-IOT-APP-2026-12.md
import type { ReactNode } from "react";
import { A, ArticleShell, CodeBlock, Header, List, NextStep, Note, Questions, Rows, Section, Sources, X, articleMetadata, h3, prose, strong, type ArticleInfo, type LinkItem, type TocItem } from "@/components/blog/ArticleParts";

export const ARTICLE: ArticleInfo = {
  path: "/blogs/how-to-build-an-iot-app",
  title: "How to Build an IoT App: Firmware, Cloud and Mobile App Guide",
  description:
    "How to build an IoT app end to end: device and firmware, connectivity, cloud, onboarding, the phone app, security, OTA updates, US rules and testing.",
  h1: "How to Build an IoT App: From Embedded Firmware to the Cloud and Your Phone",
  crumb: "How to Build an IoT App",
  published: "2026-12-31",
  modified: "2026-12-31",
  modifiedLabel: "December 31, 2026",
  modifiedPrefix: "Sources checked",
  readTime: "30 min read",
  section: "IoT",
  tags: ["IoT", "Connected devices", "Mobile apps", "Firmware", "Cloud"],
  keywords: [
    "how to build an IoT app",
    "IoT app development process",
    "IoT app architecture",
    "connect IoT device to mobile app",
    "IoT device provisioning",
    "IoT OTA firmware updates",
    "IoT security requirements",
    "connected smart device development",
    "IoT gateway",
    "embedded firmware for IoT",
  ],
  eyebrow: "IoT",
};

export const buildIotAppMetadata = articleMetadata(ARTICLE);

const IOT = "/mobile-app-development/iot-development";
const EMBEDDED = "/mobile-app-development/embedded-software-development";
const MOBILE = "/mobile-app-development/mobile-development";

const TOC: TocItem[] = [
  { id: "layers", label: "The four layers" },
  { id: "teams", label: "Who owns what" },
  { id: "example", label: "Worked example" },
  { id: "requirements", label: "1. Requirements" },
  { id: "hardware", label: "2. Hardware and firmware" },
  { id: "connectivity", label: "3. Connectivity" },
  { id: "cloud", label: "4. Cloud backend" },
  { id: "onboarding", label: "5. Identity and onboarding" },
  { id: "phone-app", label: "6. The phone app" },
  { id: "security", label: "7. Security baseline" },
  { id: "updates", label: "8. Updates and fleet" },
  { id: "rules", label: "9. Certification and law" },
  { id: "testing", label: "10. Test and pilot" },
  { id: "failures", label: "Integration failures" },
  { id: "cost", label: "Cost and time drivers" },
  { id: "stall", label: "Why projects stall" },
  { id: "partner", label: "Choosing a team" },
  { id: "questions", label: "Common questions" },
  { id: "sources", label: "Sources" },
  { id: "next", label: "Next step" },
];

/* Primary sources, each read on December 31, 2026. */
const SRC = {
  awsLens: "https://docs.aws.amazon.com/wellarchitected/latest/iot-lens/definitions.html",
  msIntro: "https://learn.microsoft.com/en-us/azure/iot/iot-introduction",
  matter16: "https://csa-iot.org/newsroom/press-releases/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/",
  matterFaq: "https://csa-iot.org/all-solutions/matter/matter-faq/",
  thread: "https://www.threadgroup.org/What-is-Thread/Overview",
  lora: "https://lora-alliance.org/about-lorawan/",
  attNbiot: "https://www.rcrwireless.com/20241120/internet-of-things-4/att-quits-nb-iot",
  verizonM2m: "https://www.verizon.com/business/products/plans/machine-to-machine/",
  fcc3g: "https://www.fcc.gov/consumers/guides/plan-ahead-phase-out-3g-cellular-networks-and-service",
  redcap: "https://www.3gpp.org/technologies/nr-redcap-glimpse",
  awsProtocols: "https://docs.aws.amazon.com/iot/latest/developerguide/protocols.html",
  awsMqtt: "https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html",
  azMqtt: "https://learn.microsoft.com/en-us/azure/iot-hub/iot-mqtt-connect-to-iot-hub",
  gcpIotCore: "https://docs.cloud.google.com/dotnet/docs/reference/Google.Cloud.Iot.V1/latest",
  greengrassV1: "https://docs.aws.amazon.com/greengrass/v1/developerguide/maintenance-policy.html",
  fleetwise: "https://docs.aws.amazon.com/iot-fleetwise/latest/developerguide/iotfleetwise-availability-change.html",
  iotCentral: "https://techcommunity.microsoft.com/blog/iotblog/azure-iot-central-is-evolving-what-you-need-to-know/4554570",
  iotEdge: "https://learn.microsoft.com/en-us/azure/iot-edge/about-iot-edge",
  shadow: "https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html",
  twin: "https://learn.microsoft.com/en-us/azure/iot-hub/iot-hub-devguide-device-twins",
  awsProvision: "https://docs.aws.amazon.com/iot/latest/developerguide/iot-provision.html",
  awsFleetProv: "https://docs.aws.amazon.com/iot/latest/developerguide/provision-wo-cert.html",
  dps: "https://learn.microsoft.com/en-us/azure/iot-dps/concepts-service",
  espProv: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/provisioning/provisioning.html",
  matterPayload: "https://github.com/project-chip/connectedhomeip/blob/master/src/setup_payload/SetupPayload.h",
  cognito: "https://docs.aws.amazon.com/iot/latest/developerguide/cognito-identities.html",
  ask: "https://developer.apple.com/documentation/accessorysetupkit",
  tn3179: "https://developer.apple.com/documentation/technotes/tn3179-understanding-local-network-privacy",
  cbScan: "https://developer.apple.com/documentation/corebluetooth/cbcentralmanager/scanforperipherals(withservices:options:)",
  hotspot: "https://developer.apple.com/documentation/networkextension/nehotspotconfiguration",
  matterSupport: "https://developer.apple.com/documentation/mattersupport",
  wifiAware: "https://developer.apple.com/documentation/wifiaware",
  btPerms: "https://developer.android.com/develop/connectivity/bluetooth/bt-permissions",
  cdm: "https://developer.android.com/develop/connectivity/bluetooth/companion-device-pairing",
  bleBackground: "https://developer.android.com/develop/connectivity/bluetooth/ble/background",
  wifiBootstrap: "https://developer.android.com/develop/connectivity/wifi/wifi-bootstrap",
  androidLocalNet: "https://developer.android.com/privacy-and-security/local-network-permission",
  apns: "https://developer.apple.com/documentation/usernotifications/setting-up-a-remote-notification-server",
  fcm: "https://firebase.google.com/docs/cloud-messaging",
  jobs: "https://docs.aws.amazon.com/iot/latest/developerguide/iot-jobs.html",
  freertosOta: "https://docs.aws.amazon.com/freertos/latest/userguide/freertos-ota-dev.html",
  adu: "https://learn.microsoft.com/en-us/azure/iot-hub-device-update/understand-device-update",
  mcuboot: "https://docs.mcuboot.com/design.html",
  nist8259a: "https://csrc.nist.gov/pubs/ir/8259/a/final",
  zephyr: "https://docs.zephyrproject.org/latest/introduction/index.html",
  zephyrDrivers: "https://docs.zephyrproject.org/latest/kernel/drivers/index.html",
  freertos: "https://www.freertos.org/Documentation/00-Overview",
  mqtt5: "https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html",
  greengrass: "https://docs.aws.amazon.com/greengrass/v2/developerguide/what-is-iot-greengrass.html",
  edgeGateway: "https://learn.microsoft.com/en-us/azure/iot-edge/iot-edge-as-gateway",
  iotRules: "https://docs.aws.amazon.com/iot/latest/developerguide/iot-rules.html",
  bleOverview: "https://developer.android.com/develop/connectivity/bluetooth/ble/ble-overview",
  hotspotEnt: "https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.developer.networking.hotspotconfiguration",
  nist8259r1: "https://csrc.nist.gov/pubs/ir/8259/r1/final",
  ctmNotice: "https://docs.fcc.gov/public/attachments/DA-26-1162A1.pdf",
  ctmIoxt: "https://docs.fcc.gov/public/attachments/DOC-420764A1.pdf",
  cfr2803: "https://www.ecfr.gov/current/title-47/part-2/section-2.803",
  cfr15201: "https://www.ecfr.gov/current/title-47/part-15/section-15.201",
  cfr15212: "https://www.ecfr.gov/current/title-47/part-15/section-15.212",
  sb327: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1798.91.04",
  psti: "https://www.gov.uk/government/publications/the-uk-product-security-and-telecommunications-infrastructure-product-security-regime",
  cra: "https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act",
  craText: "https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng",
  red: "https://eur-lex.europa.eu/eli/reg_del/2022/30/oj",
  red2026: "https://eur-lex.europa.eu/eli/reg_del/2026/339/oj/eng",
  etsi: "https://www.etsi.org/deliver/etsi_en/303600_303699/303645/",
  owaspIot: "https://owasp.org/www-project-internet-of-things/",
};

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const LAYERS: ReactNode[][] = [
  [
    "Device and firmware",
    "Sensors, a processor and the code on it. Reads the world, acts on commands, stores data while offline, updates itself",
    "Battery life, cost per unit, what happens when power or signal drops",
  ],
  [
    "Connectivity",
    "Carries messages between the device and the internet, directly or through a phone or gateway",
    "Range, power draw, monthly plans, which certifications you need",
  ],
  [
    "Cloud backend",
    "Device identities, message intake, the latest known state of each device, commands, storage, alerts, updates",
    "Platform choice, lock-in, cost per device per month",
  ],
  [
    "Apps",
    "The customer’s phone app, a web dashboard for staff, and an admin console for support",
    "Setup experience, permissions, what users see when a device is offline",
  ],
];

const OWNERSHIP: ReactNode[][] = [
  ["Embedded firmware", "Drivers for sensors and radios, the control loop, power management, local storage, the bootloader and update agent, the device side of the message format", "Battery life, behavior with no connection, recovering from a failed update"],
  ["IoT cloud", "Device identities and certificates, message intake and routing, device state, commands, update campaigns, storage, alert rules, the API the apps use", "Thousands of devices reconnecting at once, revoking a stolen device, platform changes"],
  ["Mobile and web apps", "Sign-in, device setup and claiming, live status, controls, alerts, history, sharing, support tools", "Phone permission rules, app killed in the background, old app versions still installed"],
  ["Shared by all three", "The message and command format, version numbers, what “online” means, error codes, the security model, the test plan", "This is where most integration bugs live. Write it down before anyone builds"],
];

const EXAMPLE_FLOW: ReactNode[][] = [
  ["1", "Sensor", "Water touches the probes"],
  ["2", "Firmware", "An interrupt wakes the processor, which closes the valve locally, without waiting for the cloud"],
  ["3", "Firmware", "Saves the event with an id and the time it happened, then publishes it over MQTT with QoS 1"],
  ["4", "Cloud", "A routing rule stores the event, updates the device’s reported state and sends a push notification"],
  ["5", "Phone app", "The alert arrives even with the app closed: “Leak at water heater. Valve closed 2:14 am.”"],
  ["6", "Phone app", "After the repair, the user taps “Open valve”. The backend sets the desired state to open"],
  ["7", "Firmware", "Receives the difference between desired and reported state, opens the valve and reports “open”"],
  ["8", "Phone app", "Changes from “Opening…” to “Open” only when that report arrives"],
];

const OS_CHOICE: ReactNode[][] = [
  ["Bare metal (a main loop and interrupts)", "One simple job: read a sensor, sleep, send", "Smallest and cheapest. Gets hard to maintain once a radio stack, updates and several timed tasks share the chip"],
  [<>An RTOS, such as <X key="z" href={SRC.zephyr}>Zephyr</X>{" "}or <X key="f" href={SRC.freertos}>FreeRTOS</X></>, "A microcontroller running a radio stack, sensors and an update agent side by side", "Tasks, timers and drivers with predictable timing. Zephyr ships a large set of drivers and networking; FreeRTOS is a small kernel you add libraries to"],
  ["Embedded Linux", "A gateway, camera, touchscreen or device with heavy networking", "Huge software ecosystem, but more memory, power, boot time and security patching"],
];

const GATEWAY: ReactNode[][] = [
  ["Devices cannot reach the internet on their own", "Bluetooth LE, Thread without a border router, Zigbee, or wired industrial buses such as Modbus", "Yes: a hub, border router or industrial gateway, or the phone for personal devices"],
  ["Things must keep working when the internet is down", "Alarms, safety shutoffs, machines on a factory floor", "Often: a local gateway runs the rules on site"],
  ["Many devices, one costly or slow uplink", "Dozens of sensors on a farm or in a plant", "Often: the gateway collects, filters and batches data"],
  ["Each device has Wi-Fi or cellular", "Plugged-in home devices, trackers with LTE-M", "Usually not: devices connect straight to the cloud"],
];

const PHASES: ReactNode[][] = [
  ["1. Discovery", "Requirements, hardware route, risk list", "Pick chips and dev kits; check power budget", "Choose platform; draft the message format", "Sketch setup flow and key screens"],
  ["2. Prototype", "Answers the risky questions", "Sensor and radio working on dev kits", "Devices connect with real certificates", "Setup works end to end, even if ugly"],
  ["3. Engineering build", "First custom boards", "Drivers, power, bootloader, update agent", "Device state, commands, alerts, update jobs", "Real screens, offline states, push alerts"],
  ["4. Pilot", "Dozens of units, real users", "Fix field bugs; ship real over-the-air updates", "Monitoring, support tools, scale tests", "Store release; support feedback"],
  ["5. Production", "Factory and launch", "Factory test and identity step on the line", "Fleet dashboards, certificate rotation", "Version checks against firmware in the field"],
];

const FAILURES: ReactNode[][] = [
  ["The app says “Done” but the device never changed", "The app treated “command sent” as “command done”", "Show pending until the device reports the new state; give commands an expiry time"],
  ["Duplicate or out-of-order readings", "QoS 1 can deliver a message twice; buffered data arrives late", "Give every event an id and the time it happened, and make the cloud ignore repeats"],
  ["Wrong times on events", "The device clock reset after a battery change or never synced", "Sync time on connect; let the cloud flag readings with impossible times"],
  ["Firmware update breaks the app", "Firmware renamed a field or changed units without telling anyone", "A versioned message format, owned jointly; the cloud keeps accepting the old version"],
  ["Cloud overloaded after an outage", "Every device reconnects in the same second", "Reconnect with a random delay that grows after each failure"],
  ["Whole fleet goes offline one day", "Device certificates or a root certificate expired", "Track expiry dates and rotate early through update jobs"],
  ["Setup works in the office, fails in homes", "Tested on one phone, one router, perfect signal", "A phone and router test matrix, and setup tests by people outside the team"],
  ["Battery dies in weeks, not years", "The radio stays awake longer than the design assumed", "Measure current on real hardware with real traffic, before the board is final"],
];
const REQUIREMENTS: ReactNode[][] = [
  ["Power", "Mains, rechargeable or a battery that must last for years?", "A multi-year battery rules out always-on Wi-Fi and pushes you toward Bluetooth LE, Thread, LTE-M or LoRaWAN"],
  ["Location", "Inside a home, across a farm, in a moving truck?", "Decides the radio, and whether you need a gateway or a cellular plan"],
  ["Data", "A reading per hour, or a camera stream?", "Bandwidth, power and cloud cost all follow from this"],
  ["Control", "Monitor only, or also switch things on and off?", "Commands need confirmation, expiry and an audit log"],
  ["Offline", "What must still work without the internet?", "Local control, storage on the device and sync rules"],
  ["Who sets it up", "A trained installer, or a customer with a phone?", "The onboarding flow and support load"],
  ["Data rules", "Health, location, children, workplace data?", "Privacy duties, consent screens and, sometimes, extra regulation"],
  ["Lifetime", "How many years will units stay in use?", "How long you must ship security updates, and what the cloud must keep supporting"],
];

const ROUTES: ReactNode[][] = [
  ["Use devices you already have", "Trackers, meters or machines that already report to their maker’s cloud", "Connect to that cloud’s API and build the dashboard, apps and integrations around it. Fastest, but you depend on the maker’s API"],
  ["Build on a certified module", "A new product with standard needs: Wi-Fi, Bluetooth or cellular", "You design the board and firmware around a radio module that is already certified, which cuts certification work"],
  ["Design custom hardware", "Unusual size, power, sensors or cost targets at volume", "Most control and most risk. Needs electronics design, firmware, certification and a manufacturing plan"],
];

const CONNECTIVITY: ReactNode[][] = [
  ["Wi-Fi", "Plugged-in devices in homes and offices; cameras and appliances", "Needs the customer’s network and password, so setup is the hard part. Too power-hungry for most small batteries"],
  ["Bluetooth LE", "Wearables, tools and devices used near a phone", "Short range. Without a hub, data reaches the cloud only when the phone is nearby and the app is allowed to run"],
  [<>Thread, with <X key="m" href={SRC.matterFaq}>Matter</X></>, "Low-power home devices: sensors, locks, switches", "Needs a border router in the home, such as some smart speakers and TV boxes. Matter adds a shared setup and control standard"],
  ["LTE-M", "Trackers and remote equipment that move or sit far from Wi-Fi", "A data plan per device and carrier certification. Supports mobility and power-saving modes"],
  ["NB-IoT", "Fixed, very low-data sensors", <>Risky in the US: AT&amp;T <X key="n" href={SRC.attNbiot}>stopped certifying new NB-IoT devices and selling plans</X>{" "}in late 2024 and moved customers to LTE-M. Verizon still lists it</>],
  ["LoRaWAN", "Farms, campuses and utilities: small readings over long distances", <>Unlicensed radio and <X key="l" href={SRC.lora}>gateways you or a network operator run</X>. Very small messages, slow commands</>],
  ["5G RedCap", "Devices that need more bandwidth than LTE-M, such as video or wearables", <>A <X key="r" href={SRC.redcap}>reduced-capability 5G</X>{" "}class: fewer antennas, less bandwidth, lower power than full 5G. Newer, with fewer modules to choose from</>],
];

const RETIRED: ReactNode[][] = [
  ["Google Cloud IoT Core", <>Retired <X key="g" href={SRC.gcpIotCore}>August 16, 2023</X></>, "Older guides still mention it. Google pointed customers to its IoT partners"],
  ["AWS IoT Analytics", "End of support December 15, 2025", "AWS removed the notice page after the date. Its suggested path is streaming into storage you query yourself"],
  ["AWS IoT Events", "End of support May 20, 2026", "AWS removed the notice page after the date. Move detector logic into your own rules or functions"],
  ["AWS IoT Greengrass V1", <><X key="gg" href={SRC.greengrassV1}>Support ended October 7, 2026</X></>, "Version 2 continues"],
  ["AWS IoT FleetWise", <><X key="fw" href={SRC.fleetwise}>Closed to new customers</X></>, "Existing customers continue, without new features"],
  ["Azure IoT Central", <><X key="ic" href={SRC.iotCentral}>No new apps from September 23, 2026</X>; existing apps run until September 20, 2029</>, "Microsoft suggests IoT Hub, the Device Provisioning Service and its data services instead"],
  ["Azure IoT Edge 1.5", <><X key="ie" href={SRC.iotEdge}>Support ended November 10, 2026</X></>, <>1.6 LTS is the supported release. For new edge designs, Microsoft <X key="io" href={SRC.msIntro}>recommends Azure IoT Operations</X></>],
];

const PROVISIONING: ReactNode[][] = [
  ["A unique certificate is installed in the factory", "Just-in-time provisioning or registration", "The device’s certificate is signed by your own certificate authority, registered with AWS IoT. We consider it the strongest option; it needs a secure factory step"],
  ["An installer or customer sets the device up with your app", "Provisioning by trusted user", "The app fetches a temporary claim certificate, valid for five minutes, and passes it to the device"],
  ["Neither is possible", "Provisioning by claim", "Every device ships with the same claim certificate. AWS warns this carries a larger risk if that certificate leaks"],
];

const SECURITY: ReactNode[][] = [
  ["Device identification", "Each unit has its own identity: a certificate or key, not a shared secret"],
  ["Device configuration", "Settings can be changed only by authorized people and services"],
  ["Data protection", "Data is encrypted in transit and protected at rest, on the device and in the cloud"],
  ["Logical access to interfaces", "Debug ports, local APIs and Bluetooth services require authentication or are locked in production. No default passwords"],
  ["Software update", "Signed updates can be delivered and verified over the device’s life"],
  ["Cybersecurity state awareness", "The device reports what support needs to spot a problem: version, failed sign-ins, tampering, errors"],
];

const RULES: ReactNode[][] = [
  ["Any product with a radio, US", <>The FCC says no one may <X key="a" href={SRC.cfr2803}>market a radio frequency device unless it is authorized</X>. Wi-Fi and Bluetooth radios are Part 15 intentional radiators that <X key="b" href={SRC.cfr15201}>must be certified before marketing</X>; cellular radios are certified under the FCC’s licensed-service rules</>, "Before you ship. Pre-orders are allowed only with the FCC’s required notice that delivery depends on authorization"],
  ["Products using a pre-approved radio module", <>A certified module counts as a self-contained radio. If its FCC ID is not visible in your product, your label must say so, for example <X key="c" href={SRC.cfr15212}>“Contains FCC ID: …”</X></>, "Reduces, but does not remove, testing of the finished product"],
  ["Cellular devices", "Carriers run their own device certification before a device can use their network", "Plan it into the schedule; ask your carrier and module maker early"],
  ["Connected devices sold in California", <>Must have <X key="d" href={SRC.sb327}>“reasonable security features”</X>. For a device that can be reached from outside the local network, a password unique to each device, or one the user must create before first use, counts as one</>, "In force since January 1, 2020"],
  ["US Cyber Trust Mark (voluntary)", <>The FCC’s consumer IoT label. UL Solutions withdrew as lead administrator in December 2025; the FCC <X key="e" href={SRC.ctmIoxt}>selected ioXt Alliance</X>{" "}in April 2026 and <X key="f" href={SRC.ctmNotice}>asked for comment on label rules</X>{" "}in October 2026</>, "Not fully launched as of December 2026. Design to NIST’s baseline now"],
  ["Selling in the UK", <>Since April 29, 2024: <X key="g" href={SRC.psti}>no universal default passwords</X>, a published way to report security problems, and a published minimum period of security updates</>, "Applies to manufacturers, importers and distributors"],
  ["Selling in the EU", <>Radio equipment has had <X key="h" href={SRC.red}>cybersecurity requirements since August 1, 2025</X>{" "}(the date as amended). The <X key="i" href={SRC.cra}>Cyber Resilience Act</X>{" "}requires vulnerability reporting from September 11, 2026 and applies in full from December 11, 2027</>, "The CRA expects a support period of at least five years unless the product is used for less"],
];

const TESTS: ReactNode[][] = [
  ["Real hardware in the loop", "Automated tests that flash firmware onto real boards and drive them, not only simulators"],
  ["Bad networks", "Weak signal, dropped connections, captive portals, slow cellular, a router that reboots"],
  ["Power loss", "Pull the power during an update, during a write to storage, during setup. The device must recover"],
  ["Time and order", "Messages that arrive late, twice or out of order; a device whose clock is wrong after a battery change"],
  ["Scale", "Simulated devices connecting at once, as they will after a cloud or network outage"],
  ["Phones", "Old and new iOS and Android versions, permission denied, Bluetooth off, the app killed in the background"],
  ["Setup by strangers", "People who have never seen the product, following only what is in the box"],
];

const SHADOW_CODE = `// An AWS IoT device shadow for a smart thermostat
// (example, not a client project). The app writes "desired";
// the device writes "reported"; AWS computes the difference.
{
  "state": {
    "desired":  { "targetTempF": 70, "mode": "heat" },
    "reported": { "targetTempF": 68, "mode": "heat",
                  "firmware": "1.4.2", "batteryPct": 81 }
  }
}
// The device receives a delta of { "targetTempF": 70 } when it
// next connects, applies it, then reports 70. Until then the app
// shows "Waiting for thermostat" instead of pretending it changed.`;

const ONBOARDING_CODE = `Example setup flow for a Wi-Fi device (not a client project)

1. Customer opens the app and signs in.
2. App scans the QR code on the device. It holds the device's
   serial number and a one-time setup secret.
3. App finds the device over Bluetooth LE and opens an
   encrypted session using that secret.
4. App sends the home Wi-Fi name and password over that session.
5. Device joins Wi-Fi and connects to the cloud with its own
   certificate, installed at the factory.
6. App asks the backend to link this serial number to the
   customer's account. The backend checks the device has just
   connected and is not owned by someone else.
7. App shows the first live reading. Setup is done only when
   the cloud has heard from the device, not when Wi-Fi joined.

Also design: factory reset, transfer to a new owner,
and what support sees when step 5 fails.`;

const QUESTIONS: { q: string; a: ReactNode }[] = [
  {
    q: "Does every IoT product need a phone app?",
    a: (
      <p>
        No. Industrial and fleet systems are often run from a web dashboard, with a phone app only for field staff. Consumer products usually need one, at least for setup. Some can skip their own app by supporting Matter, which lets Apple, Google and other ecosystems set up and control the device, at the cost of less control over the experience.
      </p>
    ),
  },
  {
    q: "Can I build the IoT app with Flutter or React Native?",
    a: (
      <p>
        Yes, for most of it. Screens, sign-in, dashboards and push alerts work well cross-platform. Bluetooth setup and background behavior rely on plugins maintained by the community, so test them on real devices early. If the product depends on long Bluetooth sessions, background connections or the newest setup APIs such as AccessorySetupKit, native code for that part is often the safer choice.
      </p>
    ),
  },
  {
    q: "Should the app talk to the device directly or through the cloud?",
    a: (
      <p>
        Through the cloud for everyday use, directly for setup and for local control when the internet is down. That is our recommendation rather than a platform rule: the cloud keeps the history, checks permissions and reaches the device when the phone is far away. Both phone systems also restrict background work, so a long-lived device connection needs specific background modes or services and can still be cut off.
      </p>
    ),
  },
  {
    q: "AWS IoT Core or Azure IoT Hub?",
    a: (
      <p>
        Usually the cloud your company already uses, because identity, billing and data teams are there. Both offer per-device certificates, MQTT, device state documents and remote updates, and neither supports MQTT QoS 2. Compare the parts you will lean on most: provisioning, update tooling and where the data must end up. Keep devices on standard MQTT so a later move is a project, not a rebuild.
      </p>
    ),
  },
  {
    q: "Should my product support Matter?",
    a: (
      <p>
        If it is a home product in a category Matter covers, such as lighting, locks, sensors, climate or energy, supporting it is worth weighing early. As of December 2026 the current release line is{" "}
        <X href={SRC.matter16}>Matter 1.6</X>. Matter handles local setup and control. You still need your own cloud for features beyond the standard, history and remote access outside the ecosystems. Certification adds time and cost.
      </p>
    ),
  },
  {
    q: "How long do I have to support a device after launch?",
    a: (
      <p>
        Longer than most teams plan for. The UK requires you to publish a minimum security update period, and the EU Cyber Resilience Act expects at least{" "}
        <X href={SRC.craText}>five years</X>{" "}unless the product is used for less time. Your cloud, certificates and app must stay working for that period too.
      </p>
    ),
  },
];

const SOURCES = [
  { label: "AWS IoT Lens: definitions of IoT layers", href: SRC.awsLens },
  { label: "Microsoft: What is Azure IoT?", href: SRC.msIntro },
  { label: "CSA: Matter FAQ", href: SRC.matterFaq },
  { label: "CSA: Matter 1.6 announcement", href: SRC.matter16 },
  { label: "AWS IoT Core: device communication protocols", href: SRC.awsProtocols },
  { label: "AWS IoT Core: MQTT", href: SRC.awsMqtt },
  { label: "Azure IoT Hub: communicate using MQTT", href: SRC.azMqtt },
  { label: "AWS IoT: device shadow service", href: SRC.shadow },
  { label: "Azure IoT Hub: device twins", href: SRC.twin },
  { label: "AWS IoT: device provisioning", href: SRC.awsProvision },
  { label: "Azure: Device Provisioning Service concepts", href: SRC.dps },
  { label: "Espressif: ESP-IDF unified provisioning", href: SRC.espProv },
  { label: "Zephyr Project: introduction", href: SRC.zephyr },
  { label: "FreeRTOS: documentation overview", href: SRC.freertos },
  { label: "OASIS: MQTT Version 5.0 specification", href: SRC.mqtt5 },
  { label: "AWS IoT Greengrass V2: what it is", href: SRC.greengrass },
  { label: "Azure IoT Edge: using a device as a gateway", href: SRC.edgeGateway },
  { label: "AWS IoT: rules for routing device data", href: SRC.iotRules },
  { label: "Apple: AccessorySetupKit", href: SRC.ask },
  { label: "Apple TN3179: local network privacy", href: SRC.tn3179 },
  { label: "Android: Bluetooth permissions", href: SRC.btPerms },
  { label: "Android: companion device pairing", href: SRC.cdm },
  { label: "Android: local network permission", href: SRC.androidLocalNet },
  { label: "AWS IoT Jobs", href: SRC.jobs },
  { label: "Azure: Device Update for IoT Hub", href: SRC.adu },
  { label: "MCUboot: bootloader design", href: SRC.mcuboot },
  { label: "NIST IR 8259A: IoT device cybersecurity capability core baseline", href: SRC.nist8259a },
  { label: "NIST IR 8259 Rev. 1: foundational activities for IoT product manufacturers", href: SRC.nist8259r1 },
  { label: "47 CFR 2.803: marketing of radio frequency devices", href: SRC.cfr2803 },
  { label: "FCC Public Notice DA 26-1162: Cyber Trust Mark", href: SRC.ctmNotice },
  { label: "UK government: PSTI product security regime", href: SRC.psti },
  { label: "European Commission: Cyber Resilience Act", href: SRC.cra },
  { label: "ETSI EN 303 645: consumer IoT security", href: SRC.etsi },
];

const RELATED: LinkItem[] = [
  { label: "IoT development services", href: IOT },
  { label: "Embedded software and firmware", href: EMBEDDED },
  { label: "Mobile app development", href: MOBILE },
  { label: "Fleet platform case study", href: "/case-studies/logistics-fleet-management-platform" },
  { label: "How to publish an app", href: "/blogs/how-to-publish-an-app" },
  { label: "API-first development", href: "/blogs/api-first-development" },
  { label: "From MVP to full product", href: "/blogs/mvp-to-full-product" },
];

/* ------------------------------------------------------------------ */
/* Page pieces                                                         */
/* ------------------------------------------------------------------ */

/** The four layers as a simple flow. Text only, readable without CSS. */
function LayerDiagram() {
  const parts = [
    { name: "Device", note: "sensors, firmware" },
    { name: "Connectivity", note: "Wi-Fi, BLE, cellular" },
    { name: "Cloud", note: "identity, state, data" },
    { name: "Apps", note: "phone, web, admin" },
  ];
  return (
    <figure className="mt-10 max-w-3xl">
      <ol className="grid gap-3 sm:grid-cols-4" aria-label="The four layers of an IoT product, from device to apps">
        {parts.map((p, i) => (
          <li key={p.name} className="relative rounded-2xl border border-cyan-400/25 bg-cyan-400/[0.04] p-4 text-center">
            <span className="block text-sm font-medium text-white/90">{p.name}</span>
            <span className="mt-1 block text-xs text-white/55">{p.note}</span>
            {i < parts.length - 1 && (
              <span aria-hidden="true" className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-cyan-300/70 sm:-right-3 sm:bottom-auto sm:left-auto sm:top-1/2 sm:-translate-y-1/2 sm:translate-x-0">
                <span className="sm:hidden">↓</span>
                <span className="hidden sm:inline">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-sm text-white/55">
        Data flows from the device toward the apps; commands and updates flow back. Security and updates cut across all four.
      </figcaption>
    </figure>
  );
}

export function BuildIotAppArticle() {
  return (
    <ArticleShell
      a={ARTICLE}
      toc={TOC}
      intro={
        <>
          <p>
            An IoT app is not just a phone app. It is a device that measures or controls something, a way for that device to reach the internet, a cloud that knows every device and its state, and the apps people use. If one of those four parts is designed late, the others pay for it.
          </p>
          <p className="mt-5">
            This guide walks through how to build an IoT app in ten steps, in the order the decisions have to be made. It is written for business owners and product managers planning a connected product, and for the engineers advising them. Platform, phone and regulatory facts were checked on the official pages linked beside them.
          </p>
        </>
      }
      shortAnswer={{
        title: "How to build an IoT app, in short",
        body: (
          <List
            ordered
            items={[
              <><strong className={strong}>Write down the requirements</strong>{" "}that decide everything else: power, location, data, control, offline behavior and lifetime.</>,
              <><strong className={strong}>Choose the hardware route:</strong>{" "}existing devices, a certified module, or custom hardware.</>,
              <><strong className={strong}>Pick connectivity and a protocol,</strong>{" "}usually MQTT over TLS.</>,
              <><strong className={strong}>Set up a cloud backend</strong>{" "}with device identities, device state, data storage and alerts.</>,
              <><strong className={strong}>Design identity and onboarding:</strong>{" "}a unique certificate per device and a setup flow a customer can finish.</>,
              <><strong className={strong}>Build the phone app and dashboard</strong>{" "}around real device states, including offline.</>,
              <><strong className={strong}>Meet a recognized security baseline</strong>{" "}such as NIST IR 8259A.</>,
              <><strong className={strong}>Plan signed, reversible updates</strong>{" "}and fleet monitoring before launch.</>,
              <><strong className={strong}>Certify the radio</strong>{" "}and check the laws of every market you sell in.</>,
              <><strong className={strong}>Test on real hardware, then pilot</strong>{" "}with a small fleet before production.</>,
            ]}
          />
        ),
      }}
    >
      <Section id="layers">
        <Header toc={TOC} id="layers-heading" copy={{ kicker: "Start here", title: "IoT app architecture: the four layers", lead: "Every connected product, from a smart lock to a fleet of trucks, has the same four layers. The differences are in the choices made inside each." }} />
        <LayerDiagram />
        <Rows caption="The four layers of an IoT product" head={["Layer", "What it does", "Decisions that matter"]} rows={LAYERS} />
        <p className={prose}>
          Cloud vendors slice it more finely. The <X href={SRC.awsLens}>AWS IoT Lens</X>{" "}names seven layers, including design and manufacturing, fleet provisioning and ingestion, and points out that provisioning often rests on a public key infrastructure. Microsoft describes two patterns:{" "}
          <X href={SRC.msIntro}>cloud-connected</X>, where devices talk to the cloud directly, and edge-connected, where they go through a local gateway first. Both views agree on the point most first projects miss: identity, provisioning and updates are part of the architecture, not features to add later.
        </p>
      </Section>

      <Section id="teams">
        <Header toc={TOC} id="teams-heading" copy={{ kicker: "Three disciplines", title: "Who owns what: firmware, cloud and app", lead: "A connected product needs embedded engineers, cloud engineers and app developers. Each team can do its own part well and the product still fail where the parts meet." }} />
        <Rows caption="Responsibilities across embedded software, IoT cloud and mobile apps" head={["Discipline", "Owns", "Hard problems"]} rows={OWNERSHIP} />
        <p className={prose}>
          The last row matters most. Before the first board is ordered, the three teams should agree on a written contract: every message the device sends, every command it accepts, the units and version of each, and what the app shows in each state. MQTT 5 adds{" "}
          <X href={SRC.mqtt5}>features that help with this</X>, such as user properties for carrying a format version and a message expiry interval, so a command queued for an offline device can lapse instead of arriving hours later. Whether one company or three build the parts, someone has to own that contract.
        </p>
      </Section>

      <Section id="example">
        <Header toc={TOC} id="example-heading" copy={{ kicker: "End to end", title: "A worked example: one event from sensor to phone", lead: "Here is a single leak, traced through all four layers. The same pattern applies to a freezer alarm, a door lock or a machine fault." }} />
        <p className={prose}>Example product: a Wi-Fi leak sensor with a motorized shutoff valve. It is an illustration, not a client project.</p>
        <Rows caption="Example data flow: leak sensor with shutoff valve" head={["Step", "Layer", "What happens"]} rows={EXAMPLE_FLOW} plain />
        <Note title="If the Wi-Fi is down">
          The valve still closes. The event waits in the device’s flash memory and is sent with its original time when the connection returns. Meanwhile the app shows “Last heard 3 hours ago”, never a stale “All dry”.
        </Note>
        <p className={prose}>Three design choices in this flow are worth copying:</p>
        <List
          items={[
            <><strong className={strong}>The urgent action happens on the device.</strong>{" "}Closing the valve does not depend on Wi-Fi, the cloud or the phone. The cloud is told afterward.</>,
            <><strong className={strong}>The event carries its own id and time.</strong>{" "}If it is sent twice or late, the cloud can tell, and the history stays correct.</>,
            <><strong className={strong}>The app shows what the device confirmed.</strong>{" "}“Open valve” stays pending until the device reports it, using the desired and reported state described in step 4.</>,
          ]}
        />
      </Section>

      <Section id="requirements">
        <Header toc={TOC} id="requirements-heading" copy={{ kicker: "Step 1", title: "Start with the decision, not the device", lead: "Write down what the data is for. “Know when a freezer is warming before stock spoils” leads to a different product than “show temperatures in an app”." }} />
        <p className={prose}>These eight questions settle most technical choices before anyone opens a parts catalog:</p>
        <Rows caption="Requirements that shape an IoT product" head={["Question", "Ask", "What it decides"]} rows={REQUIREMENTS} />
        <p className={prose}>
          The last row is easy to skip. A device sold today may still be on a wall in ten years. Regulators in the UK and EU now expect you to say how long you will ship security updates, so the lifetime you promise becomes a cost you carry. Section 9 has the details.
        </p>
        <h3 className={h3}>Three hardware routes</h3>
        <Rows caption="Three routes to the device layer" head={["Route", "Fits when", "What it means"]} rows={ROUTES} />
        <p className={prose}>
          The first route is more common than it sounds. In our{" "}
          <A href="/case-studies/logistics-fleet-management-platform">fleet management project</A>, the vehicle devices came from existing makers. We connected their data through the Samsara API and electronic logging devices, then built the dispatch dashboard, driver app and customer portal around it. No firmware was written. If devices that do the job already exist, start there, and spend the budget on the software people use. Our{" "}
          <A href={IOT}>IoT development team</A>{" "}can tell you early whether an existing device and API will do.
        </p>
      </Section>

      <Section id="hardware">
        <Header toc={TOC} id="hardware-heading" copy={{ kicker: "Step 2", title: "Prototype the hardware and firmware", lead: "Prove the risky parts on development boards before designing a custom circuit board." }} />
        <p className={prose}>
          Development kits built around common chips, such as the ESP32, Nordic nRF series, STM32 or a Raspberry Pi, let you test sensors, radio range and battery life in weeks rather than months. The goal of a prototype is to answer questions, not to look finished: can the sensor read accurately in the real environment, does the signal reach, and how long does the battery last with real traffic?
        </p>
        <h3 className={h3}>How firmware talks to the hardware</h3>
        <p className={prose}>
          Sensors, motors and radios connect to the processor over a few standard interfaces: I2C and SPI for most sensors and memory chips, UART for modems and GPS modules, GPIO pins for buttons, relays and interrupts, and analog inputs for simple sensors. A driver is the code that speaks one chip’s language over one of these. Zephyr, for example, gives drivers a{" "}
          <X href={SRC.zephyrDrivers}>common device model</X>, so application code reads “the temperature sensor” rather than raw registers, and swapping the part later touches less code.
        </p>
        <h3 className={h3}>Does the device need an RTOS?</h3>
        <p className={prose}>Not always. The choice depends on how many things the device must do at once:</p>
        <Rows caption="Bare metal, RTOS or embedded Linux" head={["Option", "Fits", "Trade-off"]} rows={OS_CHOICE} />
        <h3 className={h3}>Decisions that are expensive to change</h3>
        <List
          items={[
            <><strong className={strong}>A bootloader that can roll back.</strong>{" "}The device needs two places to keep firmware and a way to return to the old version if a new one fails. This must exist before the first unit ships, because it cannot be added over the air to a device that lacks it.</>,
            <><strong className={strong}>Where keys live.</strong>{" "}A secure element or the chip’s protected storage keeps the device’s private key out of reach of anyone who opens the case.</>,
            <><strong className={strong}>Behavior without a connection.</strong>{" "}How many readings the device stores, what it does with commands that arrive late, and how it reports when it comes back.</>,
          ]}
        />
        <p className={prose}>
          Choosing a radio module that is already certified, rather than designing the radio yourself, is usually the single biggest shortcut in schedule and risk. Our{" "}
          <A href={EMBEDDED}>embedded software development</A>{" "}page covers board bring-up, drivers, real-time operating systems and secure bootloaders in more depth.
        </p>
      </Section>

      <Section id="connectivity">
        <Header toc={TOC} id="connectivity-heading" copy={{ kicker: "Step 3", title: "Choose connectivity and a protocol", lead: "The radio follows from power and location. In the US, 3G networks are already gone and NB-IoT is fading." }} />
        <Note title="What this means for you">
          The radio decides battery life, whether customers pay a monthly data plan, and how much certification work you face. Pick one that will still be supported for the product’s whole life.
        </Note>
        <Rows caption="IoT connectivity options for US products, as of December 2026" head={["Option", "Fits", "Watch out for"]} rows={CONNECTIVITY} />
        <p className={prose}>
          US carriers <X href={SRC.fcc3g}>shut down their 3G networks in 2022</X>, which stranded devices built on them. The lesson for new products is to check how long a network will stay supported. AT&amp;T’s move away from NB-IoT is the current example. Verizon still lists{" "}
          <X href={SRC.verizonM2m}>LTE-M and NB-IoT</X>{" "}as supported, but LTE-M is the safer default for a device that must work nationwide. Thread is an{" "}
          <X href={SRC.thread}>open, IPv6-based protocol</X>{" "}for low-power mesh networks; Matter runs over Thread, Wi-Fi and Ethernet, and uses{" "}
          <X href={SRC.matterFaq}>Bluetooth LE only for setup</X>.
        </p>
        <h3 className={h3}>When do you need a gateway?</h3>
        <p className={prose}>Not every IoT product needs one. A gateway is a local box, or software on a hub or phone, that sits between devices and the cloud:</p>
        <Rows caption="When an IoT gateway is needed" head={["Situation", "Examples", "Gateway?"]} rows={GATEWAY} />
        <p className={prose}>
          The cloud vendors ship gateway software for this:{" "}
          <X href={SRC.greengrass}>AWS IoT Greengrass</X>{" "}lets devices act locally on the data they generate, and Azure IoT Edge describes{" "}
          <X href={SRC.edgeGateway}>two gateway patterns</X>: transparent, where messages from downstream devices pass through, and translation, where the gateway converts protocols or messages for devices that cannot connect on their own. Using the phone as the gateway for a Bluetooth device is cheapest, but data then moves only when the phone is near and the app is allowed to run.
        </p>
        <h3 className={h3}>Not every device needs to stay connected</h3>
        <p className={prose}>
          A soil sensor that reports twice a day should wake, connect, send and sleep. Keeping its radio connected would drain the battery for no benefit. Decide per product how fresh the data must be and how quickly a command must arrive. Those two numbers decide whether the device stays connected, checks in on a schedule, or only connects when something happens.
        </p>
        <h3 className={h3}>The protocol: usually MQTT</h3>
        <p className={prose}>
          MQTT is the usual choice for devices that stay connected: a light publish/subscribe protocol where devices send messages to topics on a broker and receive commands the same way. HTTPS suits devices that wake rarely, send one reading and sleep, and large downloads such as firmware. AWS IoT Core accepts{" "}
          <X href={SRC.awsProtocols}>MQTT, MQTT over WebSockets and HTTPS for publishing</X>. Two details catch teams out. Neither AWS IoT Core nor Azure IoT Hub supports MQTT’s “exactly once” delivery level, QoS 2:{" "}
          <X href={SRC.awsMqtt}>AWS does not support it</X>, and Azure IoT Hub{" "}
          <X href={SRC.azMqtt}>closes the connection</X>{" "}if a device tries. So design messages that are safe to receive twice. And AWS says connections authenticated with certificates last at most{" "}
          <X href={SRC.awsProtocols}>one to two weeks under ideal conditions</X>, are not guaranteed and can be as short as a few minutes, so devices must detect disconnection and reconnect on their own.
        </p>
      </Section>

      <Section id="cloud">
        <Header toc={TOC} id="cloud-heading" copy={{ kicker: "Step 4", title: "Build the cloud backend", lead: "The cloud is where devices get an identity, where their latest state lives, and where apps, alerts and business systems read from." }} />
        <p className={prose}>
          Microsoft lists the jobs of an IoT cloud service plainly:{" "}
          <X href={SRC.msIntro}>receive data at scale, send commands, provision devices, control and monitor device state, and manage firmware</X>. Add storage for history, rules that raise alerts, and APIs for your apps and business systems. You have three ways to get there:
        </p>
        <List
          items={[
            <><strong className={strong}>A hyperscaler IoT service.</strong>{" "}AWS IoT Core or Azure IoT Hub with its Device Provisioning Service. You get device identity, MQTT at scale, device state and update tooling, and you build the rest on the same cloud.</>,
            <><strong className={strong}>A device-cloud vendor.</strong>{" "}Some module makers and specialist platforms bundle hardware, connectivity, updates and a cloud. Faster to start; check what you can export and what happens if the vendor changes course.</>,
            <><strong className={strong}>Your own MQTT broker.</strong>{" "}Full control and no per-message platform fees, in exchange for running identity, scaling and security yourself.</>,
          ]}
        />
        <h3 className={h3}>Services that have been retired</h3>
        <p className={prose}>
          IoT platforms change faster than devices, and older guides still recommend services that no longer exist. As of December 2026:
        </p>
        <Rows caption="Retired or closing IoT cloud services, as of December 2026" head={["Service", "Status", "Note"]} rows={RETIRED} />
        <p className={prose}>
          The defense is simple and cheap if done early: keep devices on standard MQTT and certificates rather than a vendor’s proprietary SDK features, store your data where you can export it, and put a thin layer of your own between your apps and the platform’s APIs. Then a platform change is a migration project, not a recall.
        </p>
        <h3 className={h3}>The API between the cloud and your apps</h3>
        <p className={prose}>
          Apps should not read raw device messages. Device data flows into the platform, and{" "}
          <X href={SRC.iotRules}>routing rules</X>{" "}send it on to a database, a queue or your own code. Your backend then offers the apps a small, stable API: list my devices, get state and history, send a command, share a device, read alerts. That layer checks who may see and control each device, translates old firmware formats, and lets you change platforms later without rewriting the apps. Live screens can subscribe to updates over a WebSocket while open; anything that must reach a user with the app closed goes as a push notification. Our guide to{" "}
          <A href="/blogs/api-first-development">API-first development</A>{" "}covers designing that contract before building either side.
        </p>
        <h3 className={h3}>Device state: shadows and twins</h3>
        <p className={prose}>
          Apps should not wait for a device to answer before showing anything. Both clouds keep a document per device with the state the app wants and the state the device last reported. AWS calls it a{" "}
          <X href={SRC.shadow}>device shadow</X>, which makes a device’s state available “whether the device is connected to AWS IoT or not”. Azure calls it a{" "}
          <X href={SRC.twin}>device twin</X>, and notes that change notifications are not kept for offline devices, so a device must fetch the full desired state when it reconnects.
        </p>
        <CodeBlock title="Example: desired and reported state" code={SHADOW_CODE} />
        <p className={prose}>
          The app’s honesty depends on this pattern. Show what the user asked for and what the device confirmed, separately, until they match.
        </p>
      </Section>

      <Section id="onboarding">
        <Header toc={TOC} id="onboarding-heading" copy={{ kicker: "Step 5", title: "Device identity and onboarding", lead: "Two problems that look like one: how the cloud knows a device is genuine, and how a customer gets it onto their network and into their account." }} />
        <Note title="What this means for you">
          Setup is the first thing every customer does and the most common reason they call support. Budget design and testing time for it, and decide early how devices get their identity on the production line.
        </Note>
        <h3 className={h3}>Identity: one certificate per device</h3>
        <p className={prose}>
          Give every device its own X.509 certificate and private key, ideally created inside a secure element so the key never leaves the chip. The AWS IoT Lens describes two ways to do this in manufacturing:{" "}
          <X href={SRC.awsLens}>install a certificate and key on each device</X>, or use a hardware security module with credentials already in it. AWS then recommends a provisioning method by situation:
        </p>
        <Rows caption="AWS IoT provisioning options by situation" head={["Your situation", "AWS method", "How it works"]} rows={PROVISIONING} />
        <p className={prose}>
          Source: <X href={SRC.awsProvision}>AWS IoT device provisioning</X>. With fleet provisioning, AWS can also{" "}
          <X href={SRC.awsFleetProv}>sign a certificate from a request the device generates</X>, so the private key never leaves the device. On Azure, the{" "}
          <X href={SRC.dps}>Device Provisioning Service</X>{" "}does the same job with enrollment groups that share a certificate authority, or individual enrollments using an X.509 certificate or a TPM chip. Microsoft “strongly recommends” a hardware security module for storing the secret.
        </p>
        <h3 className={h3}>Onboarding: getting a customer’s device online</h3>
        <p className={prose}>
          A Wi-Fi device has to learn the home network’s name and password from somewhere. The two common ways are over Bluetooth LE from the phone, or by the device briefly creating its own Wi-Fi hotspot that the phone joins. Espressif’s{" "}
          <X href={SRC.espProv}>provisioning framework</X>{" "}is a useful reference: it supports both, notes that the hotspot route on iPhone requires the user to join the device’s network in Settings, and offers a security scheme in which a password printed on a QR sticker protects the exchange. Matter devices carry a QR code starting with{" "}
          <X href={SRC.matterPayload}>“MT:”</X>{" "}that holds the vendor, product and setup code.
        </p>
        <CodeBlock title="Example setup flow" code={ONBOARDING_CODE} />
        <p className={prose}>
          Step 6 in that flow, claiming, is easy to get wrong. If anyone who knows a serial number can add the device to their account, a used or stolen device becomes a privacy problem. Tie claiming to proof of physical access, such as the QR secret or a button press, and design transfer and factory reset at the same time.
        </p>
      </Section>

      <Section id="phone-app">
        <Header toc={TOC} id="phone-app-heading" copy={{ kicker: "Step 6", title: "How to connect an IoT device to a mobile app", lead: "Use the cloud for everyday use and talk to the device directly only for setup and local control. Then design for the limits both phone systems set." }} />
        <Note title="What this means for you">
          Apple and Google change their Bluetooth, Wi-Fi and permission rules most years. The engineering details below are why IoT apps need regular updates even when your own features stay the same.
        </Note>
        <p className={prose}>
          Our recommendation, not a platform rule: the app should reach devices through your cloud for everyday use. The cloud keeps history, checks who may do what and reaches the device when the phone is miles away. On AWS, for example, the app signs users in with{" "}
          <X href={SRC.cognito}>Amazon Cognito</X>, which issues temporary, limited credentials, and a policy limits each user to their own devices. Direct connections are for setup, and for local control when the internet is down.
        </p>
        <h3 className={h3}>iPhone and iPad</h3>
        <List
          items={[
            <><strong className={strong}>AccessorySetupKit</strong>{" "}(iOS 18 and later) shows a system sheet to find and pair your Bluetooth or Wi-Fi accessory, with your product’s name and image, and <X href={SRC.ask}>handles the Bluetooth, Wi-Fi and local network permissions</X>{" "}in one step. For new products it is the cleanest setup experience on iPhone.</>,
            <><strong className={strong}>Local network permission.</strong>{" "}Talking to a device on the home Wi-Fi, including discovering it with Bonjour, <X href={SRC.tn3179}>requires the user’s permission</X>{" "}since iOS 14, with a usage description you write. Discovery through AccessorySetupKit does not trigger this prompt; it asks for local network consent as part of setup.</>,
            <><strong className={strong}>Bluetooth in the background.</strong>{" "}Background scanning <X href={SRC.cbScan}>must name the service it is looking for</X>{" "}and works with more limits than in the foreground. Do not build features that depend on the app holding a live connection all day.</>,
            <><strong className={strong}>Joining the device’s own Wi-Fi</strong>{" "}during setup uses <X href={SRC.hotspot}>NEHotspotConfiguration</X>, which needs the <X href={SRC.hotspotEnt}>Hotspot Configuration capability</X>{" "}in your app.</>,
            <><strong className={strong}>Matter and newer options.</strong>{" "}<X href={SRC.matterSupport}>MatterSupport</X>{" "}lets an app add Matter devices to its own setup flow. iOS 26 added a <X href={SRC.wifiAware}>Wi-Fi Aware</X>{" "}framework for direct, router-free connections to paired Wi-Fi Aware accessories.</>,
          ]}
        />
        <h3 className={h3}>Android</h3>
        <List
          items={[
            <><strong className={strong}>“Nearby devices” permissions.</strong>{" "}Apps targeting Android 12 or later request <X href={SRC.btPerms}>BLUETOOTH_SCAN and BLUETOOTH_CONNECT</X>. Declaring that scans are never used for location lets you skip the location permission.</>,
            <><strong className={strong}>Companion device pairing.</strong>{" "}The <X href={SRC.cdm}>Companion Device Manager</X>{" "}shows a system pairing screen without a location permission, and after pairing can let your app run when the device comes into range.</>,
            <><strong className={strong}>Local network permission, new in Android 17.</strong>{" "}Apps targeting Android 17 are <X href={SRC.androidLocalNet}>blocked from the local network by default</X>{" "}and must request ACCESS_LOCAL_NETWORK; Google names IoT device management as a case that needs it.</>,
            <><strong className={strong}>Joining the device’s Wi-Fi</strong>{" "}uses <X href={SRC.wifiBootstrap}>WifiNetworkSpecifier</X>, approved by the user in a system dialog, with no internet over that link.</>,
            <><strong className={strong}>Short connections.</strong>{" "}Google’s guidance is to <X href={SRC.bleBackground}>keep Bluetooth connections only as long as needed</X>{" "}and disconnect when the task is done.</>,
          ]}
        />
        <p className={prose}>
          For alerts, such as a door left open or a freezer warming, the cloud sends a push notification through <X href={SRC.apns}>Apple’s push service</X>{" "}or <X href={SRC.fcm}>Firebase Cloud Messaging</X>. That reaches the user even when the app is closed, which no app-held connection can do reliably.
        </p>
        <h3 className={h3}>Screens IoT apps usually get wrong</h3>
        <List
          items={[
            <>Device offline: show when it was last heard from, not a frozen value presented as live. For apps used where signal drops, see our notes on <A key="o" href="/resources/software-engineering/offline-first-mobile">offline-first mobile apps</A>.</>,
            "Command pending: “Sent, waiting for the lock” until the device confirms, then the result.",
            "Setup failed: say which step failed and what to try, because “Something went wrong” fills the support inbox.",
            "Low battery and weak signal: warn before the device goes quiet.",
            "Shared devices: who else in the household or company can see and control this device.",
          ]}
        />
        <p className={prose}>
          Most products also need a web dashboard for staff or business customers, and an admin console for support to see a device’s history. Native, Flutter or React Native can all work for the phone app; the deciding factor is usually how much of it is Bluetooth and background work. Our{" "}
          <A href={MOBILE}>mobile app development</A>{" "}page explains how we choose, and{" "}
          <A href="/blogs/how-to-publish-an-app">how to publish an app</A>{" "}covers the store release.
        </p>
      </Section>

      <Section id="security">
        <Header toc={TOC} id="security-heading" copy={{ kicker: "Step 7", title: "Security: build to a recognized baseline", lead: "A connected device is a computer on someone’s network for years. Use a published baseline instead of inventing your own list." }} />
        <p className={prose}>
          In the US, the reference is NIST’s{" "}
          <X href={SRC.nist8259a}>IoT device cybersecurity capability core baseline</X>{" "}(NIST IR 8259A). It names six capabilities a device should have. Here is what each means in practice:
        </p>
        <Rows caption="NIST IR 8259A capabilities and what to build" head={["NIST capability", "What to build"]} rows={SECURITY} plain />
        <p className={prose}>
          NIST also finalized <X href={SRC.nist8259r1}>IR 8259 Revision 1</X>{" "}in 2026. It covers what manufacturers should do before a product is sold, including planning how it will be supported afterward. In Europe and the UK, the common reference is{" "}
          <X href={SRC.etsi}>ETSI EN 303 645</X>, the consumer IoT security standard; the current version is V3.1.3. The{" "}
          <X href={SRC.owaspIot}>OWASP IoT Top 10</X>{" "}is still a useful list of common mistakes, but its latest edition is from 2018.
        </p>
        <p className={prose}>
          Beyond the device: every cloud identity should be allowed to publish and read only its own topics, so one compromised unit cannot see the fleet. Commands from apps should be checked on the server and logged. And publish a way for security researchers to report problems. The UK already requires it, and it is cheap to set up.
        </p>
      </Section>

      <Section id="updates">
        <Header toc={TOC} id="updates-heading" copy={{ kicker: "Step 8", title: "Over-the-air updates and fleet management", lead: "Every connected product will need a fix after launch. Updates must be signed, staged and reversible." }} />
        <List
          items={[
            <><strong className={strong}>Sign every image and verify it on the device.</strong>{" "}FreeRTOS’s update agent, for example, <X href={SRC.freertosOta}>checks the digital signature of downloaded files</X>.</>,
            <><strong className={strong}>Keep a way back.</strong>{" "}The open-source MCUboot bootloader supports <X href={SRC.mcuboot}>test swaps</X>: a new image runs once, and if the firmware does not confirm it is healthy, the device returns to the previous one on the next boot.</>,
            <><strong className={strong}>Roll out in stages.</strong>{" "}Send an update to a small group, watch for failures, then widen. <X href={SRC.jobs}>AWS IoT Jobs</X>{" "}runs remote operations such as firmware updates and certificate rotation; <X href={SRC.adu}>Device Update for IoT Hub</X>{" "}supports gradual rollout by device group, A/B updates and automatic rollback.</>,
            <><strong className={strong}>Plan for Bluetooth-only devices.</strong>{" "}Without their own internet connection, they update through the phone app, so the app must handle large transfers, interruptions and resuming.</>,
            <><strong className={strong}>Rotate certificates before they expire.</strong>{" "}A certificate that lasts the device’s whole life is simpler today and a problem later.</>,
          ]}
        />
        <h3 className={h3}>Keeping firmware and app versions compatible</h3>
        <p className={prose}>
          After launch you never control which versions are in use. Some customers update the app weekly and never let a device update; others do the reverse. Plan for every pairing:
        </p>
        <List
          items={[
            "Every device reports its firmware version and what it can do, and the app turns features on from that report rather than assuming.",
            "The message format carries a version, and the cloud keeps accepting older versions until the fleet has moved on.",
            "Never release an app feature that needs firmware most of the fleet does not have yet. Roll the firmware out first.",
            "Set a minimum supported firmware for security, and give the app a clear screen asking the user to update.",
          ]}
        />
        <Note title="Monitor the fleet, not just the servers">
          Track per device: last contact, firmware version, battery, signal strength, reboot count and error codes. When an update fails on 2 devices out of 50, this is how you find out before customers do.
        </Note>
      </Section>

      <Section id="rules">
        <Header toc={TOC} id="rules-heading" copy={{ kicker: "Step 9", title: "Certification and the law (US first)", lead: "Radio certification is required before you sell. Security rules depend on where you sell. This is a summary, not legal advice." }} />
        <Rows caption="Certification and security rules for connected products, as of December 2026" head={["Applies to", "Rule", "Timing"]} rows={RULES} />
        <p className={prose}>
          The EU’s radio cybersecurity rules will be{" "}
          <X href={SRC.red2026}>replaced by the Cyber Resilience Act</X>{" "}from December 11, 2027. Under the Act, actively exploited vulnerabilities must get an{" "}
          <X href={SRC.craText}>early warning within 24 hours</X>. A US company that sells into Europe needs the reporting process ready, not just the product.
        </p>
        <p className={prose}>
          Products that handle health data, are medical devices, or are aimed at children carry further rules. Bring in a regulatory adviser before the hardware design is fixed, because some requirements change the hardware, not just the paperwork.
        </p>
      </Section>

      <Section id="testing">
        <Header toc={TOC} id="testing-heading" copy={{ kicker: "Step 10", title: "Test on real hardware, then pilot", lead: "IoT bugs live where software meets radio, power and people. Test those places on purpose." }} />
        <Rows caption="What to test in an IoT product" head={["Area", "What to test"]} rows={TESTS} plain />
        <p className={prose}>
          Then run a pilot: a few dozen real units with real users, for long enough to see battery drain, seasonal temperatures and the support questions people actually ask. Hardware usually goes through several build rounds, from engineering samples to a production trial, before mass manufacturing. Each round should change less than the one before. A pilot that ends with a list of firmware fixes and a confirmed update process is a success.
        </p>
        <h3 className={h3}>From prototype to production: how the three teams move together</h3>
        <Rows caption="Development phases for a connected product" head={["Phase", "Goal", "Embedded firmware", "IoT cloud", "Mobile app"]} rows={PHASES} minWidth="md:min-w-[860px]" />
        <p className={prose}>
          The teams work in parallel, not in sequence: the app team can build against simulated devices while boards are made, as long as the message contract from the start is honored. Our article on going{" "}
          <A href="/blogs/mvp-to-full-product">from MVP to full product</A>{" "}covers the software side of that transition.
        </p>
      </Section>

      <Section id="failures">
        <Header toc={TOC} id="failures-heading" copy={{ kicker: "Prevent these", title: "Common IoT integration failures and how teams prevent them", lead: "Each of these crosses the line between firmware, cloud and app, which is why no single team catches it alone." }} />
        <Rows caption="Common integration failures in connected products" head={["What users see", "Cause", "Prevention"]} rows={FAILURES} />
      </Section>

      <Section id="cost">
        <Header toc={TOC} id="cost-heading" copy={{ kicker: "Budget", title: "What drives IoT app cost and timeline", lead: "We do not publish price ranges, because the spread between products is too wide to be useful. These are the drivers that move it." }} />
        <List
          items={[
            <><strong className={strong}>The hardware route.</strong>{" "}Integrating existing devices costs a fraction of designing custom hardware, and takes a fraction of the time.</>,
            <><strong className={strong}>Certification.</strong>{" "}FCC and carrier certification, plus Matter or other ecosystem certification if you want it, take both money and calendar time. Certified modules reduce it.</>,
            <><strong className={strong}>Number of apps.</strong>{" "}A phone app, a web dashboard and an admin console are three products.</>,
            <><strong className={strong}>Offline and local control.</strong>{" "}Making things work without the internet adds a second set of paths to design and test.</>,
            <><strong className={strong}>Recurring costs.</strong>{" "}Cellular plans per device, cloud charges that grow with devices and messages, certificate infrastructure, and years of security updates.</>,
            <><strong className={strong}>Support period.</strong>{" "}The years of updates you commit to are part of the budget, not an afterthought.</>,
          ]}
        />
        <p className={prose}>
          For a figure for your product, <A href="/contact">contact us</A>{" "}for a free written quote.
        </p>
      </Section>

      <Section id="stall">
        <Header toc={TOC} id="stall-heading" copy={{ kicker: "Avoid this", title: "Why IoT projects stall after the pilot", lead: "Pilots prove the idea works. Production needs the parts pilots get away without." }} />
        <List
          items={[
            <><strong className={strong}>Hand-made setup.</strong>{" "}Engineers set up pilot devices themselves. Customers cannot follow the same steps, and nobody designed the version they can.</>,
            <><strong className={strong}>No factory identity.</strong>{" "}Certificates were copied onto pilot units by hand. Production needs a secure, repeatable step on the manufacturing line.</>,
            <><strong className={strong}>Updates were never tested at scale,</strong>{" "}or the bootloader cannot roll back. The first serious bug then means a truck roll or a recall.</>,
            <><strong className={strong}>Certification starts late,</strong>{" "}and a failed radio test means a board change.</>,
            <><strong className={strong}>The platform was chosen for the demo,</strong>{" "}and its per-device cost or a retirement notice only matters at volume.</>,
            <><strong className={strong}>Nobody owns the fleet after launch:</strong>{" "}monitoring, support tools and the update schedule.</>,
          ]}
        />
      </Section>

      <Section id="partner">
        <Header toc={TOC} id="partner-heading" copy={{ kicker: "Hiring", title: "Questions to ask an IoT development team", lead: "Most IoT problems appear at the seams between firmware, cloud and app. Ask about the seams." }} />
        <List
          ordered
          items={[
            "Who designs the device-to-cloud messages, and how are duplicate and late messages handled?",
            "How does each device get its identity in the factory, and how is it revoked?",
            "Show us the update process, including what happens if power fails halfway.",
            "What does the app show when a device is offline or a command has not been confirmed?",
            "Which parts of the system do we own: code, cloud accounts, certificates and signing keys?",
            "Which security baseline do you build to, and how will we report vulnerabilities?",
            "Which retired or closing services does your proposal avoid, and how would we move off the platform later?",
          ]}
        />
        <p className={prose}>
          We do not make hardware. We build the software around it: integrations, cloud, dashboards and apps through our{" "}
          <A href={IOT}>IoT and connected-device work</A>, and firmware work through our{" "}
          <A href={EMBEDDED}>embedded software team</A>. You own the code, the accounts and the keys.
        </p>
      </Section>

      <Section id="questions">
        <Header toc={TOC} id="questions-heading" copy={{ kicker: "Quick answers", title: "Common questions about building an IoT app" }} />
        <Questions items={QUESTIONS} />
      </Section>

      <Section id="sources">
        <Header toc={TOC} id="sources-heading" copy={{ kicker: "References", title: "Sources", lead: "Official documentation, standards and regulator pages, read on December 31, 2026. Platform and phone rules change often." }} />
        <Sources items={SOURCES} />
      </Section>

      <Section id="next">
        <Header toc={TOC} id="next-heading" copy={{ kicker: "Next step", title: "Start with a one-page product brief", lead: "Answer the eight questions in step 1, list the devices you already know about, and name the markets you will sell in. That page is enough for a useful first conversation." }} />
        <NextStep
          body={
            <>
              Send it to us and we will tell you which route fits, where the risks are, and what we would prototype first, whether that means connecting devices you already have, firmware work, or building the cloud and{" "}
              <A href={MOBILE}>mobile apps for your device</A>. Our{" "}
              <A href={IOT}>IoT development services</A>{" "}page shows how a project runs, and the quote is free and in writing.
            </>
          }
          ctaLabel="Send us your product brief"
          related={RELATED}
        />
      </Section>
    </ArticleShell>
  );
}
