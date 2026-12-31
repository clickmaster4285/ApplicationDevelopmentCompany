// Blog article: mobile app security for iOS and Android (/blogs/mobile-app-security-best-practices).
//
// Keyword ownership: "mobile app security best practices" (+ how to secure a
// mobile app, iOS app security, Android app security, iOS vs Android security,
// mobile app security checklist, mobile app security testing, OWASP MASVS,
// certificate pinning, Keychain vs Keystore, passkeys in mobile apps).
// Informational intent. Not owned here:
// - /mobile-app-development/mobile-development: "mobile app development company".
// - /mobile-app-development/ios-development: "iOS app development services/company".
// - /mobile-app-development/android-development: "Android app development services/company".
// Each of those pages keeps its own short security section; this article is the
// long version they link to.
//
// Claims policy: platform, store, OWASP, IETF and NIST facts were checked on the
// linked official pages on December 31, 2026 (research record below). No prices,
// no breach or vulnerability statistics, no market figures. Company experience:
// no security certification, penetration-testing accreditation or security case
// study is claimed. The worked example is invented and labeled as such.
// Research record: docs/SEO-BLOG-MOBILE-APP-SECURITY-2026-12.md
import type { ReactNode } from "react";
import { A, ArticleShell, Header, List, NextStep, Note, Questions, Rows, Section, Sources, X, articleMetadata, h3, prose, strong, type ArticleInfo, type LinkItem, type TocItem } from "@/components/blog/ArticleParts";

export const ARTICLE: ArticleInfo = {
  path: "/blogs/mobile-app-security-best-practices",
  title: "Mobile App Security Best Practices for iOS and Android",
  description:
    "How to secure iOS and Android apps: sign-in, tokens, Keychain and Keystore, TLS, API authorization, deep links, WebViews, SDKs, testing and a checklist.",
  h1: "Mobile App Security Best Practices: How to Protect iOS and Android Apps",
  crumb: "Mobile App Security",
  published: "2026-12-31",
  modified: "2026-12-31",
  modifiedLabel: "December 31, 2026",
  modifiedPrefix: "Sources checked",
  readTime: "40 min read",
  section: "Mobile Apps",
  tags: ["Mobile app security", "iOS", "Android", "OWASP MASVS", "Authentication", "API security"],
  keywords: [
    "mobile app security best practices",
    "mobile app security",
    "how to secure a mobile app",
    "iOS app security",
    "Android app security",
    "iOS vs Android security",
    "mobile app security checklist",
    "mobile app security testing",
    "OWASP MASVS",
    "certificate pinning",
    "Keychain vs Keystore",
    "passkeys in mobile apps",
  ],
  eyebrow: "Mobile Apps",
};

export const mobileAppSecurityMetadata = articleMetadata(ARTICLE);

const MOBILE = "/mobile-app-development/mobile-development";
const IOS = "/mobile-app-development/ios-development";
const ANDROID = "/mobile-app-development/android-development";

const TOC: TocItem[] = [
  { id: "threats", label: "What attackers target" },
  { id: "architecture", label: "What to trust" },
  { id: "sign-in", label: "Sign-in, MFA and passkeys" },
  { id: "tokens", label: "Sessions and tokens" },
  { id: "api", label: "API security" },
  { id: "storage", label: "Data on the device" },
  { id: "keys", label: "Keys and biometrics" },
  { id: "network", label: "TLS and pinning" },
  { id: "entry-points", label: "Deep links and entry points" },
  { id: "webview", label: "WebViews" },
  { id: "tampering", label: "Reverse engineering" },
  { id: "sdks", label: "Dependencies and SDKs" },
  { id: "privacy", label: "Privacy and logging" },
  { id: "updates", label: "Signing and updates" },
  { id: "ios-vs-android", label: "iOS vs Android" },
  { id: "example", label: "A worked example" },
  { id: "testing", label: "Security testing" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "checklist", label: "Checklist" },
  { id: "questions", label: "Questions" },
  { id: "sources", label: "Sources" },
  { id: "next", label: "Next step" },
];

/* ------------------------------------------------------------------ */
/* Sources. Read on December 31, 2026.                                 */
/* ------------------------------------------------------------------ */

const AD = "https://developer.apple.com/documentation";
const DA = "https://developer.android.com";
const PLAY = "https://support.google.com/googleplay/android-developer/answer";
const CS = "https://cheatsheetseries.owasp.org/cheatsheets";

const SRC = {
  // OWASP
  mas: "https://mas.owasp.org/",
  masvs: "https://mas.owasp.org/MASVS/",
  maswe: "https://mas.owasp.org/MASWE/",
  mastg: "https://mas.owasp.org/MASTG/",
  profiles: "https://mas.owasp.org/Profiles/",
  masvsCode: "https://mas.owasp.org/MASVS/10-MASVS-CODE/",
  masweV1: "https://mas.owasp.org/news/2026/08/17/maswe-v100-release/",
  resilience: "https://mas.owasp.org/MASVS/11-MASVS-RESILIENCE/",
  assessment: "https://mas.owasp.org/MASVS/04-Assessment_and_Certification/",
  mastgTools: "https://mas.owasp.org/MASTG/tools/",
  mastgV2: "https://mas.owasp.org/news/2026/07/04/mastg-v200-release/",
  checklistRemoved: "https://mas.owasp.org/news/2026/07/14/checklists-removal/",
  mobileTop10: "https://owasp.github.io/www-project-mobile-top-10/2023-risks/",
  apiTop10: "https://api-security.owasp.org/editions/2023/en/0x11-t10/",
  bola: "https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/",
  weakPinning: "https://mas.owasp.org/MASWE/MASVS-NETWORK/MASWE-0028/",
  weakSecrets: "https://mas.owasp.org/MASWE/MASVS-STORAGE/MASWE-0004/",
  weakLogs: "https://mas.owasp.org/MASWE/MASVS-STORAGE/MASWE-0005/",
  weakBiometric: "https://mas.owasp.org/MASWE/MASVS-AUTH/MASWE-0020/",
  weakLinks: "https://mas.owasp.org/MASWE/MASVS-PLATFORM/MASWE-0029/",
  weakWebview: "https://mas.owasp.org/MASWE/MASVS-PLATFORM/MASWE-0035/",
  pinningSheet: `${CS}/Pinning_Cheat_Sheet.html`,
  sessionSheet: `${CS}/Session_Management_Cheat_Sheet.html`,
  authSheet: `${CS}/Authentication_Cheat_Sheet.html`,
  jwtSheet: `${CS}/JSON_Web_Token_Cheat_Sheet.html`,
  loggingSheet: `${CS}/Logging_Cheat_Sheet.html`,
  stuffingSheet: `${CS}/Credential_Stuffing_Prevention_Cheat_Sheet.html`,
  asvs: "https://asvs.owasp.org/",
  // IETF, NIST, W3C, FIDO, CA/Browser Forum
  rfc8252: "https://www.rfc-editor.org/rfc/rfc8252.html",
  rfc7636: "https://www.rfc-editor.org/rfc/rfc7636.html",
  rfc9700: "https://www.rfc-editor.org/rfc/rfc9700.html",
  rfc9449: "https://www.rfc-editor.org/rfc/rfc9449.html",
  rfc7009: "https://www.rfc-editor.org/rfc/rfc7009.html",
  rfc8725: "https://www.rfc-editor.org/rfc/rfc8725.html",
  rfc9846: "https://www.rfc-editor.org/info/rfc9846",
  firstParty: "https://datatracker.ietf.org/doc/draft-ietf-oauth-first-party-apps/",
  nist: "https://pages.nist.gov/800-63-4/sp800-63b.html",
  fido: "https://fidoalliance.org/passkeys/",
  webauthn: "https://www.w3.org/TR/webauthn-3/",
  certLifetime: "https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/",
  baselineRequirements: "https://github.com/cabforum/servercert/blob/main/docs/BR.md",
  // Apple
  platformSecurity: "https://support.apple.com/guide/security/welcome/web",
  keychain: `${AD}/security/keychain-services`,
  keychainAccess: `${AD}/security/restricting-keychain-item-accessibility`,
  accessControl: `${AD}/security/secaccesscontrolcreateflags`,
  secureEnclave: `${AD}/security/protecting-keys-with-the-secure-enclave`,
  cryptoKitEnclave: `${AD}/cryptokit/secureenclave`,
  dataProtection: "https://support.apple.com/guide/security/data-protection-classes-secb010e978a/web",
  localAuth: `${AD}/localauthentication`,
  localAuthKeychain: `${AD}/localauthentication/accessing-keychain-items-with-face-id-or-touch-id`,
  localAuthLogin: `${AD}/localauthentication/logging-a-user-into-your-app-with-face-id-or-touch-id`,
  ats: `${AD}/security/preventing-insecure-network-connections`,
  pinnedDomains: `${AD}/bundleresources/information-property-list/nsapptransportsecurity/nspinneddomains`,
  serverTrust: `${AD}/foundation/performing-manual-server-trust-authentication`,
  applePasskeys: `${AD}/authenticationservices/supporting-passkeys`,
  webAuthSession: `${AD}/authenticationservices/aswebauthenticationsession`,
  appAttest: `${AD}/devicecheck/establishing-your-app-s-integrity`,
  deviceCheck: `${AD}/devicecheck`,
  appAttestSupported: `${AD}/devicecheck/dcappattestservice/issupported`,
  codeSigning: "https://support.apple.com/guide/security/app-code-signing-process-sec7c917bf14/web",
  iosSandbox: "https://support.apple.com/guide/security/security-of-runtime-process-sec15bfe098e/web",
  customScheme: `${AD}/xcode/defining-a-custom-url-scheme-for-your-app`,
  associatedDomains: `${AD}/xcode/supporting-associated-domains`,
  appBound: "https://webkit.org/blog/10882/app-bound-domains/",
  scriptMessage: `${AD}/webkit/wkscriptmessagehandler`,
  privacyManifest: `${AD}/bundleresources/privacy-manifest-files`,
  appleSdks: "https://developer.apple.com/support/third-party-SDK-requirements/",
  privacyLabels: "https://developer.apple.com/app-store/app-privacy-details/",
  purposeStrings: `${AD}/uikit/requesting-access-to-protected-resources`,
  osLog: `${AD}/os/generating-log-messages-from-your-code`,
  sceneCapture: `${AD}/uikit/uitraitcollection/scenecapturestate`,
  pasteboard: `${AD}/uikit/uipasteboard`,
  appleRequirements: "https://developer.apple.com/support/upcoming-requirements/",
  appleEu: "https://developer.apple.com/support/apps-in-the-eu",
  appleBrazil: "https://developer.apple.com/support/app-distribution-in-brazil",
  appleJapan: "https://developer.apple.com/support/app-distribution-in-japan",
  // Google
  keystore: `${DA}/privacy-and-security/keystore`,
  androidCrypto: `${DA}/privacy-and-security/cryptography`,
  securityLib: `${DA}/jetpack/androidx/releases/security`,
  securityTips: `${DA}/privacy-and-security/security-tips`,
  androidRisks: `${DA}/privacy-and-security/risks`,
  androidSandbox: "https://source.android.com/docs/security/app-sandbox",
  directBoot: `${DA}/privacy-and-security/direct-boot`,
  autoBackup: `${DA}/identity/data/autobackup`,
  biometric: `${DA}/identity/sign-in/biometric-auth`,
  netConfig: `${DA}/privacy-and-security/security-config`,
  androidSsl: `${DA}/privacy-and-security/security-ssl`,
  android15: `${DA}/about/versions/15/behavior-changes-15`,
  android17: `${DA}/about/versions/17/behavior-changes-17`,
  quantumPost: `${DA}/blog/posts/securing-androids-network-connections-for-the-quantum-era`,
  credentialManager: `${DA}/identity/credential-manager`,
  androidPasskeys: `${DA}/identity/passkeys/create-passkeys`,
  integrity: `${DA}/google/play/integrity/overview`,
  integrityVerdicts: `${DA}/google/play/integrity/verdicts`,
  appSigning: `${DA}/studio/publish/app-signing`,
  devVerification: `${DA}/developer-verification`,
  targetApi: `${PLAY}/11926878`,
  dataSafety: `${PLAY}/10787469`,
  accountDeletion: `${PLAY}/13327111`,
  userData: `${PLAY}/10144311`,
  sdkPolicy: `${PLAY}/13323374`,
  android12: `${DA}/about/versions/12/behavior-changes-12`,
  deepLinkRisk: `${DA}/privacy-and-security/risks/unsafe-use-of-deeplinks`,
  exportedRisk: `${DA}/privacy-and-security/risks/android-exported`,
  appLinks: `${DA}/training/app-links/about`,
  bridgeRisk: `${DA}/privacy-and-security/risks/insecure-webview-native-bridges`,
  fileRisk: `${DA}/privacy-and-security/risks/webview-unsafe-file-inclusion`,
  trustManagerRisk: `${DA}/privacy-and-security/risks/unsafe-trustmanager`,
  authTab: "https://developer.chrome.com/docs/android/custom-tabs/guide-auth-tab",
  hardcodedRisk: `${DA}/privacy-and-security/risks/hardcoded-cryptographic-secrets`,
  r8: `${DA}/topic/performance/app-optimization/enable-app-optimization`,
  flagSecure: `${DA}/security/fraud-prevention/activities`,
  clipboardRisk: `${DA}/privacy-and-security/risks/secure-clipboard-handling`,
  logRisk: `${DA}/privacy-and-security/risks/log-info-disclosure`,
  photoPicker: `${DA}/training/data-storage/shared/photo-picker`,
  inAppUpdates: `${DA}/guide/playcore/in-app-updates`,
};

/* ------------------------------------------------------------------ */
/* Tables                                                              */
/* ------------------------------------------------------------------ */

const THREATS: ReactNode[][] = [
  ["The backend API", "A signed-in user changes an ID in a request and reads another customer’s record", "M3 Insecure Authentication/Authorization", "The server checks who owns each record, on every request"],
  ["Passwords and secrets", "Stolen passwords are tried against the sign-in form in bulk. An API key is read out of the app package", "M1 Improper Credential Usage", "Passkeys or a second factor. No shared secrets inside the app"],
  ["Data on the phone", "Tokens sit in a plain settings file, in a cloud backup, in a log or in a screenshot", "M9 Insecure Data Storage", "Store less. Keep secrets in the Keychain or under a Keystore key"],
  ["The network", "The app accepts an invalid certificate because checking was switched off during testing", "M5 Insecure Communication", "Keep the platform’s TLS checks. Never ship code that overrides them"],
  ["Ways into the app", "A link from another app opens a screen with attacker-chosen parameters. A WebView loads a page the team does not control", "M4 Insufficient Input/Output Validation, M8 Security Misconfiguration", "Verified links, closed components, a short list of allowed web addresses"],
  ["Third-party code", "An SDK collects more than declared, or has a known flaw nobody updated", "M2 Inadequate Supply Chain Security", "A list of dependencies, scanning and regular updates"],
  ["The app package", "Someone unpacks the app, changes it and talks to your API with the modified copy", "M7 Insufficient Binary Protections", "A server that does not trust the app. App attestation where the risk justifies it"],
  ["Personal data", "The app collects data it does not need, or tells the stores something different from what it does", "M6 Inadequate Privacy Controls", "Collect less. Keep store declarations in step with the code"],
  ["Cryptography", "A home-made cipher, or a key written into the source code", "M10 Insufficient Cryptography", "Platform libraries and keys generated on the device"],
];

const PROFILES: ReactNode[][] = [
  ["MAS-L1, Essential Security", "Other apps installed on the device are the adversary", "The baseline for every app"],
  ["MAS-L2, Advanced Security", "The operating system cannot be trusted, and an attacker may hold the device", "Apps that handle money, health data or other sensitive records"],
  ["MAS-R, Resilient Security", "The person using the device is the attacker, for example a reverse engineer or a cheater", "Apps where a modified copy causes loss. OWASP’s examples include banking, insurance and games"],
  ["MAS-P, Baseline Privacy", "The concern is what the app itself collects and shares", "Any app that handles personal data"],
];

const SIGN_IN: ReactNode[][] = [
  ["Passkey", <>A key pair. The private key stays with the user’s device or credential manager, and the server keeps only the public key</>, <>Resists phishing, because <X href={SRC.webauthn}>a passkey can be used only with the site it was created for</X>. Nothing reusable is stored on your server</>, "Needs a recovery route for people who lose every device. Some users are not ready for it yet"],
  ["Password plus a second factor", "A password and an authenticator app code or a push approval", "Works for everyone. Stops most attacks that reuse stolen passwords", "A fake sign-in page can still capture both in real time"],
  ["Password plus an SMS code", "A password and a code sent by text message", "Familiar and needs no extra app", <>NIST classes the phone network as a <X href={SRC.nist}>restricted</X> channel: a service that uses it must offer an alternative and warn users of the risk</>],
  ["Sign in with another provider", "Sign in with Apple, Google or a company directory through OAuth and OpenID Connect", "No password of yours to steal. Company accounts close when a person leaves", "You depend on the provider. Your server must still validate every token it receives"],
];

const TOKENS: ReactNode[][] = [
  ["Access token", "Sent with each API request", "Short. Minutes, not days", "Memory while the app runs, or secure storage", "Works until it expires, unless the API checks a session record"],
  ["Refresh token", "Exchanged for a new access token", "Longer, with an inactivity limit and a hard limit", "Keychain on iOS. Encrypted with a Keystore key on Android", "The server rejects it on the next refresh"],
  ["Session record (server)", "The server’s own entry for this sign-in on this device", "As long as the session lives", "Your database", "Deleting it ends the session"],
];

const STORAGE: ReactNode[][] = [
  ["Refresh token, API credentials", <>Keychain item marked <X href={SRC.keychainAccess}>“this device only”</X></>, <>Encrypted with a key held in the <X href={SRC.keystore}>Android Keystore</X>, in the app’s private storage</>],
  ["Cryptographic keys", <>Created inside the <X href={SRC.secureEnclave}>Secure Enclave</X>, never exported</>, "Created in the Keystore, hardware-backed where the device supports it"],
  ["Sensitive files and local databases", <>A stricter <X href={SRC.dataProtection}>Data Protection class</X> than the default, or a database encrypted with a Keychain-held key</>, "App-private storage, encrypted with a Keystore key where the data justifies it"],
  ["Ordinary settings", "UserDefaults. Nothing secret", "SharedPreferences or DataStore. Nothing secret"],
  ["Downloads the user should share", "The Files app or a share sheet, chosen by the user", <>Shared storage, treated as <X href={SRC.securityTips}>readable by other apps</X></>],
];

const PINNING: ReactNode[][] = [
  ["What it does", "The app accepts only certificates or keys you list for your own servers, not every certificate a public authority could issue"],
  ["What it stops", "An attacker who obtains a wrongly issued certificate for your domain, or who gets a rogue authority installed on the device"],
  ["What it does not stop", <>Someone who controls the device. OWASP notes that a reverse engineer <X href={SRC.weakPinning}>may remove or modify the pins</X></>],
  ["The cost", <>If the server’s certificate changes and the pins do not match, the app cannot connect until users install an update. OWASP calls a mismatch <X href={SRC.pinningSheet}>a denial of service against your own user base</X></>],
  ["If you do it", "Pin public keys, not certificates. Ship at least one backup pin. Use the platform’s own mechanism. Rehearse a rotation before launch"],
];

const PLATFORMS: ReactNode[][] = [
  ["Storing a secret", <>You hand the secret to the <X href={SRC.keychain}>Keychain</X> and choose when it can be read</>, <>The <X href={SRC.keystore}>Keystore</X> holds keys, not data. You encrypt the secret with a Keystore key and store the result yourself</>, "The Android side is more code and easier to get wrong. Google has deprecated the Jetpack library that used to wrap it"],
  ["Hardware-protected keys", <>Secure Enclave. Keys are <X href={SRC.secureEnclave}>created inside it</X> and cannot be imported or exported</>, <>A trusted execution environment on most devices, and a separate <X href={SRC.keystore}>StrongBox</X> chip on some</>, "On Android, check what a key actually got. StrongBox supports fewer algorithms and is slower"],
  ["Sandbox", <>Every third-party app is <X href={SRC.iosSandbox}>sandboxed</X> and limited to its own container</>, <>Each app runs under its own user ID in <X href={SRC.androidSandbox}>its own sandbox</X></>, "Android gives apps more ways to call each other: activities, services, receivers and providers. Each one that is open is an entry point"],
  ["Files at rest", <>Four <X href={SRC.dataProtection}>Data Protection classes</X>. The default protects files until the first unlock after a restart</>, <>File-based encryption. App data is available <X href={SRC.directBoot}>only after the first unlock</X> by default</>, "Similar defaults. On iOS you can ask for stricter protection per file"],
  ["Backups", <>Keychain items marked “this device only” are <X href={SRC.keychainAccess}>not moved to another device</X></>, <>Auto Backup is <X href={SRC.autoBackup}>on by default</X> and includes settings files, app files and databases</>, "On Android you must write backup rules or secrets may travel with a backup"],
  ["Permissions and privacy declarations", <>Purpose strings in the app, a <X href={SRC.privacyManifest}>privacy manifest</X>, and privacy details on the store page</>, <>Runtime permissions, a disclosure before certain requests, and the <X href={SRC.dataSafety}>Data safety form</X></>, "Both stores hold you responsible for what your SDKs collect"],
  ["Biometrics", <>Face ID, Touch ID or Optic ID through <X href={SRC.localAuth}>LocalAuthentication</X>. Tie it to a Keychain item for real protection</>, <><X href={SRC.biometric}>BiometricPrompt</X>. It accepts Class 3 (strong) or Class 2 (weak) biometrics, and Keystore keys can require the strong class</>, "Sensor quality varies across Android models. Check the class, not just that a sensor exists"],
  ["Passkeys and sign-in", <>AuthenticationServices, with an <X href={SRC.applePasskeys}>associated domain</X></>, <><X href={SRC.credentialManager}>Credential Manager</X>, with a Digital Asset Links file. Passkeys need Android 9 or later</>, "Different APIs, the same server. The website must publish a file for each platform"],
  ["Network rules", <><X href={SRC.ats}>App Transport Security</X>, set in the app’s Info.plist</>, <><X href={SRC.netConfig}>Network Security Configuration</X>, an XML file</>, "Both block unencrypted traffic by default for current apps. Exceptions are where problems start"],
  ["Links into the app", <>Universal Links, proved by a <X href={SRC.associatedDomains}>file on your website</X></>, <>App Links, proved by a <X href={SRC.appLinks}>file on your website</X> and the signing certificate</>, "On both, a custom scheme such as myapp:// can be claimed by another app"],
  ["Code signing", <>All code must be signed with an <X href={SRC.codeSigning}>Apple-issued certificate</X></>, <>Signed with your own key. On Google Play, <X href={SRC.appSigning}>Play App Signing</X> holds the app signing key and you keep an upload key</>, "A lost or stolen Android upload key can be reset. Protect signing access on both"],
  ["App integrity checks", <><X href={SRC.appAttest}>App Attest</X>: Apple certifies that a key belongs to a genuine copy of your app</>, <><X href={SRC.integrity}>Play Integrity API</X>: Google returns verdicts on the app, the device and the account</>, "Different data and different limits. Your server needs separate handling for each"],
  ["Distribution", <>The App Store, plus alternative app marketplaces in <X href={SRC.appleEu}>the EU</X>, <X href={SRC.appleJapan}>Japan</X> and <X href={SRC.appleBrazil}>Brazil</X></>, <>Google Play, other stores and direct installs. <X href={SRC.devVerification}>Developer verification</X> is being phased in</>, "Android users are more likely to meet a repackaged copy of your app outside the official store"],
  ["Forcing an update", "No system API. The app asks your server for the minimum supported version", <>The <X href={SRC.inAppUpdates}>in-app updates API</X> can show a full-screen update the user must accept</>, "Build the server-side minimum-version check on both, and add the Android API on top"],
  ["Security testing", "Compiled native code. A tester usually needs a jailbroken device or a specially signed build from you", "Bytecode that decompiles into readable code. Emulators and rooted test devices are easy to set up", "Android apps are quicker to inspect, for testers and attackers alike. Give your tester builds for both"],
];

const TESTS: ReactNode[][] = [
  ["Static analysis (SAST)", "The source code, or the built app, without running it", "Unsafe API use, switched-off certificate checks, open components, hardcoded keys", "Logic flaws and anything that depends on the server", "Every change"],
  ["Dependency analysis (SCA)", "The list of libraries and SDKs, against known vulnerabilities", "Outdated or vulnerable components, license problems", "Flaws nobody has reported, and what an SDK does with data", "Every change, and on a schedule"],
  ["Secret scanning", "The repository and the built package", "Keys, passwords and tokens committed by mistake", "Secrets that were removed from the code but never replaced", "Every change"],
  ["Dynamic analysis (DAST)", "The running app, with its traffic passed through an intercepting proxy", "Data sent in clear, weak certificate checking, sensitive data in requests, logs and caches", "Code paths the tester did not reach", "Every release"],
  ["API security testing", "The backend, called directly without the app", "Missing ownership checks, hidden admin functions, no rate limits, old versions still running", "Problems that exist only in the client", "Every release, with the core cases automated"],
  ["Sign-in and permission testing", "Two or more test accounts with different roles", "One user reading another’s data, sessions that survive sign-out, refresh tokens that can be replayed", "Rare role combinations nobody listed", "Every release"],
  ["Storage verification", "The app’s files, Keychain entries, backups and screenshots on a test device", "Tokens and personal data stored where they should not be", "Data written only in unusual flows", "Every release"],
  ["Runtime and tampering checks", "A rooted or jailbroken test device and an instrumentation tool", "Whether a modified app still gets service, and whether local checks can be skipped", "A determined attacker with more time than the test allowed", "Where the risk profile calls for it"],
  ["Penetration test", "Everything above, by an independent specialist working like an attacker", "Chains of small flaws, and business-logic abuse", "Anything outside the agreed scope and time", "Before launch for sensitive apps, then after major changes"],
];

const CHECKLIST: ReactNode[][] = [
  ["Design", <>Pick a risk profile. List the sensitive data and decide what never reaches the phone. Decide the sign-in methods and the recovery route. Define roles and who owns each record. Agree how sessions end</>],
  ["Build", <>No secrets in the app package. Tokens in the Keychain or under a Keystore key. Platform TLS checks left on. Verified links only for sensitive flows. Components closed unless they must be open. WebViews limited to a list of addresses. No personal data or tokens in logs. Backup rules written</>],
  ["Before release", <>Dependency and secret scans clean. Ownership tests pass with two accounts. Storage checked on a real device. Debug settings and test endpoints removed. Privacy manifest, privacy details and Data safety form match what the code and SDKs do. Minimum-version check works</>],
  ["After release", <>Watch failed sign-ins, token reuse and permission refusals. Update SDKs on a schedule. Raise the minimum version when a flaw is fixed. Meet store deadlines for new SDK and API levels. Retest after major changes</>],
];

/* ------------------------------------------------------------------ */
/* Questions                                                           */
/* ------------------------------------------------------------------ */

const QUESTIONS: { q: string; a: ReactNode }[] = [
  {
    q: "Is iOS more secure than Android for app development?",
    a: (
      <p>
        Neither platform makes an app secure. Both sandbox apps, encrypt storage, offer hardware-protected keys and block unencrypted traffic by default. The differences are practical. Android runs on more hardware, so key storage and biometric quality vary by device. Android apps are easier to unpack and can be installed from outside the store. iOS gives a simpler way to store a secret. Most serious flaws sit elsewhere, in the API and in how the app uses these features, and those are the same on both.
      </p>
    ),
  },
  {
    q: "Is certificate pinning still recommended?",
    a: (
      <p>
        Not as a default. Google’s Android documentation says pinning <X href={SRC.androidSsl}>is not recommended</X>, and OWASP’s pinning cheat sheet says <X href={SRC.pinningSheet}>most apps should rely on default TLS validation</X>. OWASP’s mobile standard still lists pinning for endpoints you control, and the weakness behind it applies at the higher-risk profile. So it is a choice for apps with sensitive data and a team that can manage rotation. If you pin, pin public keys, ship backup pins and practice replacing them.
      </p>
    ),
  },
  {
    q: "Is EncryptedSharedPreferences deprecated, and what replaces it?",
    a: (
      <p>
        Yes. Google’s release notes say all APIs in the Jetpack security-crypto library <X href={SRC.securityLib}>were deprecated in version 1.1.0</X>, and its cryptography page says there will be no further releases. Google points to platform APIs and direct use of the Android Keystore. In practice that means generating a key in the Keystore, encrypting the value with it, and storing the result in the app’s private storage.
      </p>
    ),
  },
  {
    q: "What is the difference between Play Integrity and App Attest?",
    a: (
      <p>
        Both help a server judge whether a request comes from a genuine copy of your app. <X href={SRC.appAttest}>App Attest</X> on iOS creates a key in the Secure Enclave, and Apple certifies that it belongs to a valid instance of your app. The <X href={SRC.integrityVerdicts}>Play Integrity API</X> on Android returns verdicts about the app, the device and the Play account. Neither is proof. Apple says App Attest <X href={SRC.deviceCheck}>cannot definitively pinpoint a compromised operating system</X>, and Google says to use its verdicts <X href={SRC.integrity}>alongside other signals</X>. The older SafetyNet Attestation API has been retired, and Play Integrity replaces it.
      </p>
    ),
  },
  {
    q: "How do you store API keys and tokens securely in a mobile app?",
    a: (
      <p>
        A key shared by every copy of the app cannot be kept secret, because anyone can download and unpack the package. Keep such keys on your server and let the app call your server instead. Where a provider requires a key in the app, restrict what it can do. Tokens issued to one user after sign-in are different: store them in the iOS Keychain, or encrypted under an Android Keystore key, and keep them out of logs, backups and web content.
      </p>
    ),
  },
  {
    q: "Can a mobile app be protected from reverse engineering?",
    a: (
      <p>
        It can be slowed, not prevented. Obfuscation and tamper checks raise the effort needed, which matters for games, payment apps and apps with valuable logic. OWASP’s standard says these techniques <X href={SRC.resilience}>must not be used as a substitute</X> for a sound security architecture. Design as if the attacker can read the app’s code, and keep anything that must stay secret on the server.
      </p>
    ),
  },
  {
    q: "Are passkeys safer than passwords and SMS codes?",
    a: (
      <p>
        For most risks, yes. A passkey works only with the site it was created for, so a fake sign-in page gets nothing it can use, and your server holds no password to steal. NIST’s current guidelines allow synced passkeys <X href={SRC.nist}>up to its middle assurance level</X> and treat text-message codes as restricted. The work is in the edges: account recovery, people with one old device, and keeping a second method until your users have moved.
      </p>
    ),
  },
  {
    q: "What are OWASP MASVS and the OWASP Mobile Top 10?",
    a: (
      <p>
        The <X href={SRC.masvs}>MASVS</X> is OWASP’s standard for mobile app security: eight groups of controls covering storage, cryptography, authentication, network, platform interaction, code, resilience and privacy. The <X href={SRC.mastg}>MASTG</X> is the testing guide that goes with it, and the <X href={SRC.maswe}>MASWE</X> is the list of weaknesses that links the two. The <X href={SRC.mobileTop10}>Mobile Top 10</X> is a shorter awareness list of common risks, last issued in 2024. Use the Top 10 to explain risk and the MASVS to scope and test.
      </p>
    ),
  },
  {
    q: "What is the difference between security testing and a penetration test?",
    a: (
      <p>
        Security testing is the routine work: scanners in the build, dependency checks and scripted tests that run on every release. A penetration test is a time-limited exercise in which an independent specialist attacks the app and its API the way a real attacker would, and reports what they could reach. Scanners are cheap and repeatable but miss logic flaws. A penetration test finds those but covers one moment in time. Sensitive apps need both. Our guide on <A href="/resources/security-compliance/penetration-testing-expectations/">what to expect from a penetration test</A> covers scope and reports.
      </p>
    ),
  },
  {
    q: "Can an app be compromised after it passes store review?",
    a: (
      <p>
        Yes. Store review checks an app against store rules. It is not a security audit of your backend, your access rules or your SDKs. An API flaw can be exploited without touching the app. An SDK can change its behavior in a later version. A new vulnerability can be published in a library you shipped a year ago. Security continues after release, which is why updates and monitoring belong in the plan.
      </p>
    ),
  },
  {
    q: "Do Flutter and React Native apps need different security?",
    a: (
      <p>
        The rules are the same, and the server side is identical. What changes is how the app reaches platform features. Secure storage, biometrics, passkeys and attestation go through plugins or native modules, so their quality and upkeep become part of your risk. JavaScript bundles and Dart code can be unpacked like any other app code. Our <A href="/blogs/flutter-vs-react-native-architecture">Flutter vs React Native architecture guide</A> covers the security points for each framework.
      </p>
    ),
  },
];

/* ------------------------------------------------------------------ */
/* Sources and related                                                 */
/* ------------------------------------------------------------------ */

const SOURCES = [
  { label: "OWASP Mobile Application Security (MAS) project", href: SRC.mas },
  { label: "OWASP MASVS: Mobile Application Security Verification Standard", href: SRC.masvs },
  { label: "OWASP MASTG: Mobile Application Security Testing Guide", href: SRC.mastg },
  { label: "OWASP MASWE: Mobile Application Security Weakness Enumeration", href: SRC.maswe },
  { label: "OWASP MAS testing profiles", href: SRC.profiles },
  { label: "OWASP MASVS-RESILIENCE", href: SRC.resilience },
  { label: "OWASP MASVS: assessment and certification", href: SRC.assessment },
  { label: "OWASP Mobile Top 10 2024", href: SRC.mobileTop10 },
  { label: "OWASP API Security Top 10 2023", href: SRC.apiTop10 },
  { label: "OWASP Application Security Verification Standard (ASVS)", href: SRC.asvs },
  { label: "OWASP Pinning Cheat Sheet", href: SRC.pinningSheet },
  { label: "OWASP Session Management Cheat Sheet", href: SRC.sessionSheet },
  { label: "OWASP Authentication Cheat Sheet", href: SRC.authSheet },
  { label: "OWASP JSON Web Token Cheat Sheet", href: SRC.jwtSheet },
  { label: "OWASP Logging Cheat Sheet", href: SRC.loggingSheet },
  { label: "OWASP Credential Stuffing Prevention Cheat Sheet", href: SRC.stuffingSheet },
  { label: "IETF RFC 8252: OAuth 2.0 for Native Apps", href: SRC.rfc8252 },
  { label: "IETF RFC 7636: Proof Key for Code Exchange (PKCE)", href: SRC.rfc7636 },
  { label: "IETF RFC 9700: Best Current Practice for OAuth 2.0 Security", href: SRC.rfc9700 },
  { label: "IETF RFC 9449: OAuth 2.0 Demonstrating Proof of Possession (DPoP)", href: SRC.rfc9449 },
  { label: "IETF RFC 7009: OAuth 2.0 Token Revocation", href: SRC.rfc7009 },
  { label: "IETF RFC 8725: JSON Web Token Best Current Practices", href: SRC.rfc8725 },
  { label: "IETF RFC 9846: TLS 1.3", href: SRC.rfc9846 },
  { label: "NIST SP 800-63B-4: Authentication and Authenticator Management", href: SRC.nist },
  { label: "W3C Web Authentication Level 3", href: SRC.webauthn },
  { label: "FIDO Alliance: passkeys", href: SRC.fido },
  { label: "CA/Browser Forum ballot SC-081v3: certificate validity schedule", href: SRC.certLifetime },
  { label: "CA/Browser Forum: TLS Baseline Requirements", href: SRC.baselineRequirements },
  { label: "Apple Platform Security guide", href: SRC.platformSecurity },
  { label: "Apple: Keychain Services", href: SRC.keychain },
  { label: "Apple: restricting keychain item accessibility", href: SRC.keychainAccess },
  { label: "Apple: protecting keys with the Secure Enclave", href: SRC.secureEnclave },
  { label: "Apple: Data Protection classes", href: SRC.dataProtection },
  { label: "Apple: accessing keychain items with Face ID or Touch ID", href: SRC.localAuthKeychain },
  { label: "Apple: preventing insecure network connections (App Transport Security)", href: SRC.ats },
  { label: "Apple: supporting passkeys", href: SRC.applePasskeys },
  { label: "Apple: establishing your app’s integrity (App Attest)", href: SRC.appAttest },
  { label: "Apple: defining a custom URL scheme for your app", href: SRC.customScheme },
  { label: "Apple: privacy manifest files", href: SRC.privacyManifest },
  { label: "Apple: third-party SDK requirements", href: SRC.appleSdks },
  { label: "Apple: generating log messages from your code", href: SRC.osLog },
  { label: "Android: Keystore system", href: SRC.keystore },
  { label: "Android: cryptography", href: SRC.androidCrypto },
  { label: "Android: security tips", href: SRC.securityTips },
  { label: "Android: common security risks", href: SRC.androidRisks },
  { label: "Android: Auto Backup", href: SRC.autoBackup },
  { label: "Android: biometric authentication", href: SRC.biometric },
  { label: "Android: network security configuration", href: SRC.netConfig },
  { label: "Android: security with network protocols", href: SRC.androidSsl },
  { label: "Android: Credential Manager", href: SRC.credentialManager },
  { label: "Android: Play Integrity API", href: SRC.integrity },
  { label: "Android: unsafe use of deep links", href: SRC.deepLinkRisk },
  { label: "Android: insecure WebView native bridges", href: SRC.bridgeRisk },
  { label: "Android: in-app updates", href: SRC.inAppUpdates },
  { label: "Google Play: target API level requirements", href: SRC.targetApi },
  { label: "Google Play: Data safety form", href: SRC.dataSafety },
  { label: "Google Play: SDK requirements", href: SRC.sdkPolicy },
];

const RELATED: LinkItem[] = [
  { label: "Mobile app development for iOS and Android", href: MOBILE },
  { label: "iOS app development", href: IOS },
  { label: "Android app development", href: ANDROID },
  { label: "API-first development", href: "/blogs/api-first-development" },
  { label: "How to publish an app", href: "/blogs/how-to-publish-an-app" },
  { label: "Flutter vs React Native architecture", href: "/blogs/flutter-vs-react-native-architecture" },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

/** Five flows through the example system. Text only, readable without CSS. */
function FlowDiagram() {
  const rows = [
    { name: "Sign-in", steps: ["App opens the system browser", "User signs in with a passkey", "Code returns on a verified link", "App exchanges it with PKCE", "Tokens stored"] },
    { name: "Each request", steps: ["Short-lived access token", "TLS with platform checks", "API checks token, role and record owner", "Only the needed fields return"] },
    { name: "Refresh", steps: ["Refresh token used once", "Server issues a new pair", "Old token retired", "A reused token ends the session"] },
    { name: "Revocation", steps: ["User or support ends a session", "Server deletes the session record", "Next request or refresh fails", "App returns to sign-in"] },
    { name: "Release", steps: ["Dependency and secret scans", "Security tests", "Signed build", "Store review", "Minimum version raised if needed"] },
  ];
  return (
    <figure className="mt-10 max-w-3xl">
      <div className="grid gap-3">
        {rows.map((r) => (
          <div key={r.name} className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.03] p-4 sm:flex sm:items-center sm:gap-4">
            <p className="text-sm font-medium text-white/90 sm:w-32 sm:shrink-0">{r.name}</p>
            <ol className="mt-2 flex flex-wrap items-center gap-2 sm:mt-0" aria-label={`${r.name}: steps`}>
              {r.steps.map((step, i) => (
                <li key={step} className="flex items-center gap-2 text-xs text-white/65">
                  <span className="rounded-full border border-white/15 px-3 py-1">{step}</span>
                  {i < r.steps.length - 1 && <span aria-hidden="true" className="text-cyan-300/70">→</span>}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 text-sm text-white/55">
        In every row the decision is made on the server. The app carries credentials and shows results.
      </figcaption>
    </figure>
  );
}

export function MobileAppSecurityArticle() {
  return (
    <ArticleShell
      a={ARTICLE}
      toc={TOC}
      intro={
        <>
          <p>
            A mobile app is a program that runs on a device you do not control, talks to a server over networks you do not control, and can be downloaded and taken apart by anyone. Mobile app security is the set of decisions that keep your users’ data and your business safe under those conditions.
          </p>
          <p className="mt-5">
            This guide sets out mobile app security best practices for iOS and Android as one design, from sign-in to the server and through each release. It is written for product owners and the engineers who advise them. Every platform and standards fact is linked to the official page it came from.
          </p>
        </>
      }
      shortAnswer={{
        title: "Mobile app security: the short answer",
        body: (
          <List
            items={[
              <><strong className={strong}>The server decides.</strong>{" "}Every permission check happens on the backend, on every request. Anything the app enforces on its own can be bypassed.</>,
              <><strong className={strong}>Nothing shared stays secret inside an app.</strong>{" "}Anyone can unpack the package. Keep API keys on the server and give each user short-lived tokens.</>,
              <><strong className={strong}>Use what the platform provides.</strong>{" "}That means the Keychain, the Keystore, the system TLS checks, verified links and the system sign-in screens. Custom replacements are a common source of client flaws.</>,
              <><strong className={strong}>iOS and Android differ in the details.</strong>{" "}Storage, backups, biometrics, links and integrity checks each need separate work on each platform.</>,
              <><strong className={strong}>Obfuscation and pinning are extras.</strong>{" "}They slow an attacker down. They do not replace any of the points above.</>,
            ]}
          />
        ),
      }}
    >
      <Section id="threats">
        <Header toc={TOC} id="threats-heading" copy={{ kicker: "Start here", title: "Common mobile app security threats", lead: "Attacks on mobile products fall into a small number of places. Knowing them tells you where the effort should go." }} />
        <p className={prose}>
          The table uses the <X href={SRC.mobileTop10}>OWASP Mobile Top 10</X>, last issued in 2024, as a reference. The match between each row and a Top 10 item is our reading. OWASP is a nonprofit that publishes free, widely used security guidance.
        </p>
        <Rows caption="Where mobile apps are attacked, with the closest OWASP Mobile Top 10 item" head={["Where", "What goes wrong", "Closest OWASP Mobile Top 10 item", "Main defense"]} rows={THREATS} minWidth="md:min-w-[900px]" />
        <p className={prose}>
          Two things stand out. First, the most damaging flaws are often on the server, not in the app. An attacker does not need your app to call your API. Second, most rows are prevented by ordinary design decisions made early, not by a security product added at the end.
        </p>
      </Section>

      <Section id="architecture">
        <Header toc={TOC} id="architecture-heading" copy={{ kicker: "Principles", title: "Security architecture: decide what to trust", lead: "The controls in the rest of this guide follow from four decisions about trust. Make them first and the details become easier." }} />
        <List
          ordered
          items={[
            <><strong className={strong}>Treat the app as untrusted.</strong>{" "}The app runs on the user’s device, and the user may be the attacker. The app’s job is to carry a credential and show results. It never has the last word on who may do what.</>,
            <><strong className={strong}>Put every decision on the server.</strong>{" "}Prices, balances, roles, limits and ownership are checked by the backend each time. Hiding a button in the app is a convenience, not a control.</>,
            <><strong className={strong}>Keep as little as possible on the phone.</strong>{" "}Data that is not on the device cannot leak from it. Decide for each field whether it needs to be stored, for how long, and what happens at sign-out.</>,
            <><strong className={strong}>Prefer platform features to your own.</strong>{" "}Apple and Google maintain key storage, TLS, biometrics and link verification, and fix them when flaws appear. Code you write to replace them becomes yours to maintain.</>,
          ]}
        />
        <h3 className={h3}>How far to go: the OWASP profiles</h3>
        <p className={prose}>
          Not every app needs the same depth. The <X href={SRC.masvs}>OWASP MASVS</X> groups mobile controls into eight areas: storage, cryptography, authentication, network, platform interaction, code, resilience and privacy. OWASP’s older “L1, L2 and R” verification levels are now published as <X href={SRC.profiles}>MAS testing profiles</X>, which describe who you assume the attacker is.
        </p>
        <Rows caption="OWASP MAS testing profiles and when each applies" head={["Profile", "What it assumes", "Typical use"]} rows={PROFILES} />
        <p className={prose}>
          Profiles combine. OWASP suggests L1 with privacy for a news or calendar app, and L2 with privacy and resilience for banking. Pick the combination before design starts, because it decides scope. It is one of the first things we settle when planning <A href={MOBILE}>mobile app development</A> for both platforms. OWASP adds that for the highest assurance, a profile based on your own threat model remains the recommended approach.
        </p>
        <Note title="The MASVS covers the app, not the backend">
          OWASP states that the MASVS <X href={SRC.assessment}>covers only the client side</X>. The API behind the app should be checked against the <X href={SRC.asvs}>OWASP ASVS</X>. OWASP also does not certify apps, vendors or testers, so treat any claim of “OWASP certified” with care.
        </Note>
      </Section>

      <Section id="sign-in">
        <Header toc={TOC} id="sign-in-heading" copy={{ kicker: "Identity", title: "Authentication, multi-factor authentication and passkeys", lead: "Authentication answers one question: who is this? The design choice is which proof you accept, and where the user types it." }} />
        <Rows caption="Sign-in methods for mobile apps compared" head={["Method", "What it is", "Strengths", "Limits"]} rows={SIGN_IN} minWidth="md:min-w-[880px]" />
        <h3 className={h3}>Where the sign-in happens</h3>
        <p className={prose}>
          When sign-in goes through OAuth, the standard for native apps is clear. <X href={SRC.rfc8252}>RFC 8252</X> says native apps must use an external user-agent, meaning the system browser or a browser tab the system provides, and must not use an embedded WebView. A WebView belongs to the app, so the app could read what the user types, and the user cannot tell a real sign-in page from a copy.
        </p>
        <List
          items={[
            <><strong className={strong}>On iOS</strong>, use <X href={SRC.webAuthSession}>ASWebAuthenticationSession</X>. Apple says it ensures that only the calling app’s session receives the callback, even when another app has registered the same callback scheme.</>,
            <><strong className={strong}>On Android</strong>, use Custom Tabs or the newer <X href={SRC.authTab}>Auth Tab</X>, which returns the result through a callback. From Chrome 137 it can replace a Custom Tabs sign-in directly.</>,
            <><strong className={strong}>Use PKCE.</strong>{" "}A mobile app is a public client: it cannot keep a client secret. <X href={SRC.rfc7636}>PKCE</X> ties the sign-in to the app instance that started it, and RFC 8252 requires it.</>,
            <><strong className={strong}>Avoid the old shortcuts.</strong>{" "}The current OAuth security practice, <X href={SRC.rfc9700}>RFC 9700</X>, says the password grant must not be used and advises against the implicit grant.</>,
          ]}
        />
        <p className={prose}>
          Many apps sign users in on their own native screens against their own backend. That is common for first-party apps. The IETF’s work on a standard for it is <X href={SRC.firstParty}>still a draft</X>. Everything below on tokens, storage and revocation applies either way.
        </p>
        <h3 className={h3}>Passkeys on each platform</h3>
        <p className={prose}>
          A <X href={SRC.fido}>passkey</X> replaces the password with a key pair. On iOS, passkeys go through <X href={SRC.applePasskeys}>AuthenticationServices</X> and need an associated domain. On Android they go through <X href={SRC.androidPasskeys}>Credential Manager</X> and need a Digital Asset Links file on your website. The server side is the same WebAuthn exchange for both, which became a <X href={SRC.webauthn}>W3C Recommendation at Level 3</X> in August 2026.
        </p>
        <h3 className={h3}>Rules that apply to every method</h3>
        <List
          items={[
            <><strong className={strong}>Offer a second factor.</strong>{" "}OWASP calls multi-factor authentication <X href={SRC.authSheet}>by far the best defense</X> against most password-related attacks.</>,
            <><strong className={strong}>Follow current password rules.</strong>{" "}NIST’s 2025 guidelines <X href={SRC.nist}>ask for length</X>, at least 15 characters when a password is the only factor, and say services must not impose composition rules or periodic changes. They require checking new passwords against lists of known-bad ones.</>,
            <><strong className={strong}>Slow down guessing on the server.</strong>{" "}Limits in the app do nothing against someone calling the API directly. OWASP advises <X href={SRC.stuffingSheet}>layered defenses</X> against bulk password attempts, not one fixed limit.</>,
            <><strong className={strong}>Ask again for risky actions.</strong>{" "}Changing an email address, adding a payee or exporting data deserves a fresh check even inside a valid session.</>,
            <><strong className={strong}>Design recovery as carefully as sign-in.</strong>{" "}A strong sign-in with a weak “forgot my password” flow is a weak sign-in.</>,
          ]}
        />
      </Section>

      <Section id="tokens">
        <Header toc={TOC} id="tokens-heading" copy={{ kicker: "Sessions", title: "Secure session management and token handling", lead: "After sign-in, the app holds tokens instead of the password. How long they live, where they are kept and how they are cancelled decides what a stolen phone or a leaked token is worth." }} />
        <Rows caption="Access tokens, refresh tokens and server session records" head={["Item", "What it does", "Lifetime", "Where it is kept", "How it is cancelled"]} rows={TOKENS} minWidth="md:min-w-[900px]" />
        <h3 className={h3}>Refresh-token security</h3>
        <p className={prose}>
          The refresh token is the valuable one, because it produces new access tokens. RFC 9700 requires that refresh tokens for public clients, which includes mobile apps, are <X href={SRC.rfc9700}>either sender-constrained or rotated</X>.
        </p>
        <List
          items={[
            <><strong className={strong}>Rotation.</strong>{" "}Each refresh returns a new refresh token and retires the old one. If a retired token is ever presented again, either the user or a thief is replaying it. The server cannot tell which, so it ends the whole session and the user signs in again.</>,
            <><strong className={strong}>Sender-constraining.</strong>{" "}With <X href={SRC.rfc9449}>DPoP</X>, each request is signed with a private key held by the app. A copied token is useless without that key. On a phone the key can sit in the Secure Enclave or the Keystore so it cannot be exported. The standard notes a limit: an attacker with control of the device can still use the key while the app is running.</>,
            <><strong className={strong}>Limits.</strong>{" "}Give refresh tokens an inactivity limit and a hard maximum age, so a forgotten device eventually signs itself out.</>,
          ]}
        />
        <h3 className={h3}>Revoking a session</h3>
        <p className={prose}>
          A self-contained token such as a JWT is valid until it expires. OWASP notes that this style makes <X href={SRC.jwtSheet}>revocation and sign-out harder</X>. The practical answer is a session record on the server for each sign-in on each device. The refresh step checks it every time, and the API checks it for sensitive actions. With that record you can offer three things users expect:
        </p>
        <List
          items={[
            "A list of signed-in devices, with a way to sign each one out.",
            "Sign-out everywhere after a password change, a passkey removal or a report of a lost phone.",
            "An administrator action that ends a user’s sessions when they leave an organization.",
          ]}
        />
        <p className={prose}>
          How long a session may last depends on the risk. As a reference point, NIST’s guidelines <X href={SRC.nist}>suggest</X> re-authentication at least every 30 days at its lowest assurance level, and at its middle level every 24 hours, or after an hour of inactivity. OWASP’s advice is that <X href={SRC.sessionSheet}>every session should have an absolute limit</X> however active it is.
        </p>
        <h3 className={h3}>If you use JWTs</h3>
        <p className={prose}>
          The server must <X href={SRC.rfc8725}>fix the accepted algorithms</X> and check the issuer and the audience on every token. The app should treat the token as an opaque string. A JWT’s contents are encoded, not encrypted, so do not put anything in it that the holder should not read.
        </p>
      </Section>

      <Section id="api">
        <Header toc={TOC} id="api-heading" copy={{ kicker: "Backend", title: "API security, authorization and backend communication", lead: "Authorization answers the second question: is this user allowed to do this, to this record? It is the question mobile teams most often leave to the app." }} />
        <p className={prose}>
          The first item in the <X href={SRC.apiTop10}>OWASP API Security Top 10</X> is <X href={SRC.bola}>broken object level authorization</X>. The server confirms the user is signed in, then returns whatever record ID the request names. Changing one number in the request exposes another customer’s data. The app’s screens never offered that record, but the API did.
        </p>
        <List
          items={[
            <><strong className={strong}>Check ownership on every request.</strong>{" "}Take the user from the validated token, never from a field in the request body, and confirm that this user may read or change this record.</>,
            <><strong className={strong}>Check functions as well as records.</strong>{" "}An admin endpoint that the consumer app never calls is still reachable. The server must refuse it by role.</>,
            <><strong className={strong}>Return only what the screen needs.</strong>{" "}A response that includes every database field, filtered by the app before display, has already leaked them.</>,
            <><strong className={strong}>Validate input on the server.</strong>{" "}Checks in the app help the user. Checks on the server protect the data.</>,
            <><strong className={strong}>Limit use.</strong>{" "}Rate limits per user and per device protect sign-in, one-time codes, search and anything that costs you money per call.</>,
            <><strong className={strong}>Retire old versions.</strong>{" "}Old app versions keep calling old endpoints for years. Keep an inventory, and close versions on a schedule. This is where the minimum-version check described under updates earns its place.</>,
          ]}
        />
        <h3 className={h3}>Secrets do not belong in the app</h3>
        <p className={prose}>
          A key written into the app is delivered to everyone who downloads it. OWASP describes such secrets as <X href={SRC.weakSecrets}>recoverable by anyone who downloads the package</X>, and Google’s guidance says an attacker with reverse engineering tools can <X href={SRC.hardcodedRisk}>retrieve a hard-coded secret very easily</X>. This holds for keys in configuration files and keys split up or encoded in code.
        </p>
        <List
          items={[
            "Calls to paid or privileged third-party services go through your backend, which holds the key.",
            "Where a provider needs a key inside the app, such as a maps key, restrict it to your app and to the functions it needs, and set a quota.",
            "Per-user credentials come from sign-in and expire. Nothing built into the app should grant access on its own.",
          ]}
        />
        <p className={prose}>
          Agreeing the API’s shape and rules before the apps are built makes these checks part of the design. Our guide to <A href="/blogs/api-first-development">API-first development</A> describes that process, and our <A href="/web-development/api-development">API development</A> page covers the service.
        </p>
      </Section>

      <Section id="storage">
        <Header toc={TOC} id="storage-heading" copy={{ kicker: "On the device", title: "Secure local data storage and encryption at rest", lead: "Both platforms encrypt the device’s storage. That protects a locked phone. It does not decide which of your data is on the phone, who else can read it, or whether it leaves in a backup." }} />
        <Rows caption="Where to keep each kind of data on iOS and Android" head={["Data", "iOS", "Android"]} rows={STORAGE} />
        <h3 className={h3}>iOS storage details</h3>
        <List
          items={[
            <><strong className={strong}>Choose the Keychain accessibility on purpose.</strong>{" "}The default lets an item be read <X href={SRC.keychainAccess}>only while the device is unlocked</X>. Apps that work in the background need “after first unlock”. Items marked “this device only” are not moved to a new device from a backup.</>,
            <><strong className={strong}>The strictest class has a side effect.</strong>{" "}Items stored as “when passcode set, this device only” are deleted if the user turns the passcode off.</>,
            <><strong className={strong}>Files have a weaker default than many expect.</strong>{" "}Third-party app files are <X href={SRC.dataProtection}>protected until the first unlock</X> after a restart, then stay available while the phone is locked. Ask for complete protection on files that hold sensitive records.</>,
            <><strong className={strong}>Do not assume uninstalling clears the Keychain.</strong>{" "}Apple’s documentation does not specify what happens to Keychain items when an app is removed. Clear old items on first launch after an install.</>,
          ]}
        />
        <h3 className={h3}>Android storage details</h3>
        <List
          items={[
            <><strong className={strong}>The Keystore protects keys, not data.</strong>{" "}Google says key material <X href={SRC.keystore}>never enters the application process</X>. An attacker who compromises the app might use its keys, but cannot extract them. You encrypt your data with such a key and store the result.</>,
            <><strong className={strong}>EncryptedSharedPreferences is deprecated.</strong>{" "}All APIs in the Jetpack security-crypto library <X href={SRC.securityLib}>were deprecated</X>, in favor of platform APIs and direct use of the Keystore. Much published advice still recommends it.</>,
            <><strong className={strong}>Write backup rules.</strong>{" "}<X href={SRC.autoBackup}>Auto Backup</X> is on by default and covers settings files, app files and databases. Exclude files that hold tokens and keys. For apps that target Android 12 or later, Google notes that turning backup off does not stop device-to-device transfer on some manufacturers’ devices, so use data extraction rules as well.</>,
            <><strong className={strong}>Keep sensitive files off shared storage.</strong>{" "}Google’s guidance is to store <X href={SRC.securityTips}>only non-sensitive information</X> there.</>,
          ]}
        />
        <h3 className={h3}>Leaks that are not storage</h3>
        <p className={prose}>
          The MASVS has a separate control for data that escapes by side routes. Check the app-switcher snapshot, the keyboard’s learning, the clipboard, WebView caches, notifications on the lock screen, and logs. Each has a platform setting, covered in the sections on privacy and logging below.
        </p>
      </Section>

      <Section id="keys">
        <Header toc={TOC} id="keys-heading" copy={{ kicker: "Cryptography", title: "Secure key management and biometric authentication", lead: "Encryption is only as good as the place the key is kept. On a phone, the best place is hardware the app cannot read." }} />
        <List
          items={[
            <><strong className={strong}>Generate keys on the device, inside secure hardware.</strong>{" "}On iOS, Secure Enclave keys are <X href={SRC.secureEnclave}>created there and cannot be moved in or out</X>. The classic API supports one elliptic curve, and Apple’s <X href={SRC.cryptoKitEnclave}>CryptoKit</X> now lists post-quantum key types as well. On Android, the Keystore uses a trusted execution environment or, on some devices, a StrongBox chip.</>,
            <><strong className={strong}>Check what you got on Android.</strong>{" "}Hardware backing applies only if the device supports the algorithm you asked for. StrongBox supports a short list, and Google says that <X href={SRC.keystore}>for most apps it is not necessary</X>.</>,
            <><strong className={strong}>Use standard algorithms through platform libraries.</strong>{" "}Google’s <X href={SRC.androidCrypto}>cryptography guidance</X> recommends AES-256, SHA-2 and established signature schemes. Do not design your own.</>,
            <><strong className={strong}>Keep server secrets on the server.</strong>{" "}Signing keys for tokens, database credentials and third-party keys live in a secrets manager with rotation, never in the app or the repository.</>,
          ]}
        />
        <h3 className={h3}>Biometrics: bind them to a key</h3>
        <p className={prose}>
          Face and fingerprint checks happen on the device. The app never sees the biometric data. Apple’s LocalAuthentication returns <X href={SRC.localAuth}>only a yes or no</X>. That is the weakness. If the app simply continues on “yes”, someone who controls the device can change the answer. OWASP describes this as local authentication that is <X href={SRC.weakBiometric}>not cryptographically tied to a protected resource</X>, and adds that local authentication is only as strong as what it unlocks.
        </p>
        <List
          items={[
            <><strong className={strong}>On iOS</strong>, store a secret in the Keychain with an <X href={SRC.accessControl}>access control</X> that requires biometrics. The system releases the item only after a successful check. Choosing “current set” invalidates it if a new face or finger is enrolled. Apple’s <X href={SRC.localAuthKeychain}>sample</X> shows the pattern.</>,
            <><strong className={strong}>On Android</strong>, create a Keystore key that requires user authentication and pass it to <X href={SRC.biometric}>BiometricPrompt</X> in a CryptoObject. Ask for the strong class, Class 3, which is the one Keystore key authentication uses. By default, a biometric-only key is invalidated when a new biometric is enrolled.</>,
            <><strong className={strong}>For actions on the server</strong>, have the device sign a challenge with that key and let the server verify the signature. The server should not act on a field that says the user passed a check.</>,
            <><strong className={strong}>Decide the fallback for each action.</strong>{" "}Apple advises against <X href={SRC.localAuthLogin}>depending on biometrics alone</X>, since not everyone can use them. OWASP flags a passcode fallback as a weakness for sensitive transactions. Opening the app can fall back to the passcode. Approving a payment may not.</>,
          ]}
        />
        <p className={prose}>
          A biometric check proves that an enrolled person is holding this phone. It is not a second factor sent to your server, and it does not replace sign-in.
        </p>
      </Section>

      <Section id="network">
        <Header toc={TOC} id="network-heading" copy={{ kicker: "In transit", title: "Encryption in transit: TLS and certificate validation", lead: "Both platforms give a correctly configured connection by default. Most network flaws in apps come from changing those defaults." }} />
        <List
          items={[
            <><strong className={strong}>iOS.</strong>{" "}<X href={SRC.ats}>App Transport Security</X> requires TLS 1.2 or later with forward secrecy. Exceptions such as allowing arbitrary loads need a justification and can trigger extra App Store review.</>,
            <><strong className={strong}>Android.</strong>{" "}Unencrypted traffic has been off by default since Android 9. Certificate authorities added by the user are <X href={SRC.netConfig}>not trusted by default</X> by current apps. Apps that target Android 15 <X href={SRC.android15}>cannot use TLS 1.0 or 1.1</X>, and apps that target Android 17 get Certificate Transparency checks by default.</>,
            <><strong className={strong}>The server.</strong>{" "}Offer TLS 1.3, now specified in <X href={SRC.rfc9846}>RFC 9846</X>, and keep 1.2 only while older devices need it.</>,
            <><strong className={strong}>Leave certificate checking alone.</strong>{" "}Apple’s advice is to <X href={SRC.serverTrust}>let the system’s default handling evaluate server trust</X>. The classic Android flaw is a <X href={SRC.trustManagerRisk}>custom trust manager</X> that accepts every certificate, added to make a test server work and never removed.</>,
            <><strong className={strong}>Keep test settings out of release builds.</strong>{" "}Android’s debug overrides apply only to debuggable builds. Use them instead of loosening the main configuration.</>,
          ]}
        />
        <h3 className={h3}>Certificate pinning: a decision, not a default</h3>
        <Rows caption="What certificate pinning does and what it costs" head={["Question", "Answer"]} rows={PINNING} plain />
        <p className={prose}>
          The official positions differ, which is why advice online conflicts. Google says pinning <X href={SRC.androidSsl}>is not recommended for Android apps</X>, because a future server change would lock out users until they update. OWASP’s cheat sheet says most apps should avoid it, and that you should not pin a connection where you do not control both ends. OWASP’s mobile standard lists pinning for endpoints the developer controls, with the related weakness applying at the higher-risk profile.
        </p>
        <p className={prose}>
          Timing now matters more. The CA/Browser Forum <X href={SRC.certLifetime}>voted to shorten</X> public TLS certificates in steps. Its <X href={SRC.baselineRequirements}>Baseline Requirements</X> set the maximum at 200 days since March 15, 2026, 100 days from March 15, 2027 and 47 days from March 15, 2029. An app pinned to a single certificate would need a new release every few months. Google’s December 2026 guidance on Android networking also says to <X href={SRC.quantumPost}>avoid static pinning that blocks certificate authority rotation</X>.
        </p>
        <p className={prose}>
          If your risk profile calls for it, both platforms have a built-in way: <X href={SRC.pinnedDomains}>NSPinnedDomains</X> on iOS 14 and later, and a pin set in Android’s network security configuration. Whatever you choose, remember what HTTPS covers. It protects data between the app and the server. It says nothing about what the server does with a request once it arrives.
        </p>
      </Section>

      <Section id="entry-points">
        <Header toc={TOC} id="entry-points-heading" copy={{ kicker: "Ways in", title: "Deep links and application entry points", lead: "Every way to start a screen from outside the app is an input, and inputs can be forged. The work is to keep the list of entry points short and to distrust what arrives." }} />
        <h3 className={h3}>Verified links, not custom schemes</h3>
        <p className={prose}>
          A custom scheme such as myapp:// is not owned by anyone. Apple says that if several apps register the same scheme, <X href={SRC.customScheme}>the app the system opens is undefined</X>, and Android likewise <X href={SRC.deepLinkRisk}>allows multiple apps to register for the same link</X>. A malicious app can register your scheme and receive whatever the link carries.
        </p>
        <List
          items={[
            <><strong className={strong}>Use Universal Links on iOS and App Links on Android</strong>{" "}for anything sensitive. Both are ordinary https links that the system ties to your app through <X href={SRC.associatedDomains}>a file on your website</X>, so another app cannot claim them. On Android the file is checked against <X href={SRC.appLinks}>your signing certificate</X>.</>,
            <><strong className={strong}>Treat every parameter as untrusted.</strong>{" "}OWASP’s advice is to <X href={SRC.weakLinks}>treat every deep link URL and parameter as untrusted input</X>. Validate it as you would a form field.</>,
            <><strong className={strong}>Do not carry secrets in links.</strong>{" "}Where a link must carry a token, as in a password reset, make it single-use and short-lived.</>,
            <><strong className={strong}>Do not let a link act.</strong>{" "}A link may open the “confirm transfer” screen. It should not make the transfer. Require a signed-in session and a tap.</>,
          ]}
        />
        <h3 className={h3}>Other entry points</h3>
        <List
          items={[
            <><strong className={strong}>Android components.</strong>{" "}Activities, services, receivers and content providers can be called by other apps when they are <X href={SRC.exportedRisk}>exported</X>. Apps that target Android 12 or later must <X href={SRC.android12}>set this explicitly</X> on every activity, service and receiver that has an intent filter, or the app cannot be installed on those versions. Export only what must be public, and protect the rest with permissions.</>,
            <><strong className={strong}>Intents and pending intents.</strong>{" "}Do not forward an incoming intent to another component without checking it, and declare pending intents as immutable unless they need to change.</>,
            <><strong className={strong}>iOS extensions and shared containers.</strong>{" "}Share extensions, widgets and app groups widen the set of code that can reach your data. Give each only what it needs.</>,
            <><strong className={strong}>Push notifications.</strong>{" "}Treat the payload as a hint to fetch data over the authenticated API, not as trusted content, and keep sensitive text out of what shows on the lock screen.</>,
          ]}
        />
      </Section>

      <Section id="webview">
        <Header toc={TOC} id="webview-heading" copy={{ kicker: "Embedded web", title: "WebView security", lead: "A WebView puts a browser engine inside your app, with your app’s permissions around it and none of the browser’s own protections on show." }} />
        <p className={prose}>
          OWASP puts it directly: loading untrusted content into a WebView is <X href={SRC.weakWebview}>more dangerous than opening it in an external browser</X>. The page runs inside your app and may reach whatever you connected to it.
        </p>
        <List
          items={[
            <><strong className={strong}>Decide whether you need one.</strong>{" "}For content you do not control, such as a partner’s site or a link in a message, open the system browser or a browser tab instead.</>,
            <><strong className={strong}>Allow a short list of addresses.</strong>{" "}Restrict navigation to your own domains and send everything else to the browser. On iOS, <X href={SRC.appBound}>App-Bound Domains</X> can limit a WKWebView to at most ten named domains.</>,
            <><strong className={strong}>Keep the bridge small.</strong>{" "}A bridge lets JavaScript in the page call native code. On Android, addJavascriptInterface exposes the object to <X href={SRC.bridgeRisk}>every frame, including iframes</X>, and OWASP recommends a message listener with an origin check instead. On iOS the bridge is a <X href={SRC.scriptMessage}>script message handler</X>. On both, treat each message as untrusted, and never expose a function that returns tokens or files.</>,
            <><strong className={strong}>Keep the safe defaults.</strong>{" "}Android’s WebView does not run JavaScript until you enable it, and file access is <X href={SRC.fileRisk}>off by default</X> from API level 30. Leave Safe Browsing on.</>,
            <><strong className={strong}>Never use a WebView for third-party sign-in.</strong>{" "}That is the rule from the sign-in section above.</>,
            <><strong className={strong}>Hybrid apps.</strong>{" "}If the whole interface is web content, load it from the app package or from your own domain only, and treat any third-party script as code that runs with your bridge.</>,
          ]}
        />
      </Section>

      <Section id="tampering">
        <Header toc={TOC} id="tampering-heading" copy={{ kicker: "Resilience", title: "Reverse engineering, tampering and runtime protection", lead: "Anyone can download your app, unpack it and run a changed copy. Protections on the device raise the effort. They do not change who controls the device." }} />
        <h3 className={h3}>What these controls are for</h3>
        <p className={prose}>
          OWASP’s position is the most useful summary. The absence of resilience measures <X href={SRC.resilience}>is not in itself a vulnerability</X>. They add protection against specific threats, on top of everything else, and must not stand in for sound architecture. OWASP also warns of false positives that lock out legitimate users.
        </p>
        <List
          items={[
            <><strong className={strong}>Obfuscation</strong>{" "}renames and restructures code so it is slower to read. On Android, Google describes its R8 tool as <X href={SRC.r8}>an optimizer</X> that shrinks the app, not as a security control. Obfuscation hides how the code works for a while. It does not hide a key.</>,
            <><strong className={strong}>Root and jailbreak detection</strong>{" "}looks for signs that the system has been modified. Apple documents no API for it. A check that runs on a device the attacker controls can be found and switched off, so use the result as one signal for the server, not as a gate.</>,
            <><strong className={strong}>Tamper and debugger checks</strong>{" "}detect a changed package or an attached tool. They have the same limit.</>,
          ]}
        />
        <h3 className={h3}>App attestation: asking the platform</h3>
        <p className={prose}>
          Attestation moves the judgment off the device. The platform vendor vouches for the app, and your server reads the result.
        </p>
        <List
          items={[
            <><strong className={strong}>App Attest (iOS 14 and later).</strong>{" "}The app creates a key in the Secure Enclave, and Apple’s servers <X href={SRC.appAttest}>certify that it belongs to a valid instance of your app</X>. Apple states the limits: no single policy can eliminate all fraud, the service <X href={SRC.deviceCheck}>cannot definitively pinpoint a compromised operating system</X>, and <X href={SRC.appAttestSupported}>not all devices support it</X>.</>,
            <><strong className={strong}>Play Integrity API (Android).</strong>{" "}Google returns <X href={SRC.integrityVerdicts}>verdicts</X> on whether the app is the one Play distributed, whether the device passes integrity checks and whether the account is licensed. Google says to use it <X href={SRC.integrity}>alongside other signals</X>, not as the sole defense. The verdict must be checked on your server, and there is a default daily request quota.</>,
            <><strong className={strong}>Use the result as a risk signal.</strong>{" "}Check it on the server at sensitive moments: account creation, sign-in from a new device, a payment. Decide in advance what a failed or missing verdict does. Blocking outright will turn away some genuine users on unusual devices.</>,
          ]}
        />
        <p className={prose}>
          Whether this is worth building depends on the profile chosen earlier. It makes sense when a modified client can cause loss. For many business apps, a server that never trusts the client already removes the incentive.
        </p>
      </Section>

      <Section id="sdks">
        <Header toc={TOC} id="sdks-heading" copy={{ kicker: "Supply chain", title: "Dependency and third-party SDK security", lead: "Most of the code in a typical app was written by someone else. It runs with your app’s permissions, and both stores hold you responsible for it." }} />
        <List
          items={[
            <><strong className={strong}>Keep a list.</strong>{" "}Record every library and SDK, its version, what it is for and what data it touches. Pin versions so builds are repeatable.</>,
            <><strong className={strong}>Scan it.</strong>{" "}Dependency analysis compares the list with published vulnerabilities on every build. The MASVS asks that an app use <X href={SRC.masvsCode}>only components without known vulnerabilities</X>.</>,
            <><strong className={strong}>Update on a schedule.</strong>{" "}Small regular updates are routine. An update forced by a disclosed flaw, across two years of changes, is an emergency.</>,
            <><strong className={strong}>Review what each SDK adds.</strong>{" "}Check the permissions it requests, the network addresses it calls and the data it collects before it goes in, and remove SDKs nobody uses.</>,
            <><strong className={strong}>Meet Apple’s SDK rules.</strong>{" "}Apple publishes a <X href={SRC.appleSdks}>list of commonly used SDKs</X> that must include a privacy manifest, and a signature when used as a binary dependency.</>,
            <><strong className={strong}>Meet Google’s.</strong>{" "}Google Play’s policy says that if you include an SDK, <X href={SRC.sdkPolicy}>you are responsible</X> for ensuring its code and practices do not cause your app to break policy.</>,
            <><strong className={strong}>Protect the build.</strong>{" "}Signing keys, store credentials and the build pipeline deserve the same care as production servers. Limit who can release.</>,
          ]}
        />
        <p className={prose}>
          Our note on <A href="/resources/security-compliance/third-party-dependency-risk/">third-party dependency risk</A> goes further into choosing and tracking components.
        </p>
      </Section>

      <Section id="privacy">
        <Header toc={TOC} id="privacy-heading" copy={{ kicker: "Sensitive data", title: "Privacy permissions, sensitive data handling and secure logging", lead: "Privacy is the eighth MASVS area, and both stores enforce their own rules on top of it. Most of the work is collecting less and saying accurately what you collect." }} />
        <h3 className={h3}>Permissions and declarations</h3>
        <List
          items={[
            <><strong className={strong}>Ask when the feature needs it.</strong>{" "}Request the camera when the user taps “scan”, not at first launch. A request with context is easier for the user to understand.</>,
            <><strong className={strong}>Prefer the narrow option.</strong>{" "}Android’s <X href={SRC.photoPicker}>photo picker</X> gives access only to the images the user chooses, with no storage permission. Approximate location is enough for many features.</>,
            <><strong className={strong}>iOS.</strong>{" "}Each protected resource needs a <X href={SRC.purposeStrings}>purpose string</X>, and Apple notes you are responsible for access made by external SDKs. A <X href={SRC.privacyManifest}>privacy manifest</X> declares collected data and the reasons for using certain APIs. The store page carries <X href={SRC.privacyLabels}>privacy details</X> that must include what third-party code collects.</>,
            <><strong className={strong}>Android.</strong>{" "}Every published app must complete the <X href={SRC.dataSafety}>Data safety form</X>, including data handled by SDKs. Google’s <X href={SRC.userData}>User Data policy</X> requires a disclosure inside the app before certain requests. Apps that let people create an account must <X href={SRC.accountDeletion}>let them request its deletion</X>, in the app and through a web link.</>,
            <><strong className={strong}>Keep declarations true.</strong>{" "}Review them whenever an SDK is added or updated. A mismatch is a common cause of store rejection and of lost trust.</>,
          ]}
        />
        <h3 className={h3}>Sensitive screens</h3>
        <List
          items={[
            <><strong className={strong}>Screenshots and recording.</strong>{" "}On Android, <X href={SRC.flagSecure}>FLAG_SECURE</X> blocks screenshots and display on non-secure screens for a window. On iOS, the app can detect that the screen <X href={SRC.sceneCapture}>is being captured</X> and hide content. We found no official iOS API that blocks a screenshot.</>,
            <><strong className={strong}>Clipboard.</strong>{" "}On Android, mark copied secrets as <X href={SRC.clipboardRisk}>sensitive</X> so they are hidden in the preview. On iOS, a <X href={SRC.pasteboard}>pasteboard item</X> can be limited to the local device and given an expiry time.</>,
            <><strong className={strong}>App switcher.</strong>{" "}Cover or blur sensitive screens when the app moves to the background.</>,
          ]}
        />
        <h3 className={h3}>Secure logging and error reporting</h3>
        <p className={prose}>
          Logs leave the app in more ways than teams expect: device logs, crash reports, analytics events and support attachments. OWASP’s rule for mobile is <X href={SRC.weakLogs}>do not log sensitive data at all</X>.
        </p>
        <List
          items={[
            <><strong className={strong}>On the device.</strong>{" "}Apple’s logging system <X href={SRC.osLog}>redacts dynamic strings by default</X>, and you mark values public on purpose. Google’s guidance is <X href={SRC.logRisk}>not to log sensitive data</X> and to strip log calls from release builds.</>,
            <><strong className={strong}>In crash and analytics tools.</strong>{" "}They receive whatever you send. Remove tokens, full request bodies, email addresses and free text before an event leaves the app.</>,
            <><strong className={strong}>On the server.</strong>{" "}OWASP’s <X href={SRC.loggingSheet}>logging cheat sheet</X> lists what to keep out: session identifiers, access tokens, passwords, keys and payment data. Record a user ID and a session reference instead.</>,
            <><strong className={strong}>Log the events that matter.</strong>{" "}Sign-ins and failures, password and passkey changes, new devices, refused permission checks, reuse of a refresh token and failed integrity checks. Each needs who, what, when and from which device.</>,
            <><strong className={strong}>Show safe errors.</strong>{" "}The user sees a short message and a reference number. The stack trace stays on the server.</>,
          ]}
        />
      </Section>

      <Section id="updates">
        <Header toc={TOC} id="updates-heading" copy={{ kicker: "Release", title: "Code signing, distribution and secure application updates", lead: "A fix protects nobody until users run it. Signing proves the update is yours, and an update policy decides how long an old, flawed version stays in use." }} />
        <List
          items={[
            <><strong className={strong}>Signing.</strong>{" "}On iOS, all executable code must be signed with an <X href={SRC.codeSigning}>Apple-issued certificate</X>. On Android, each update must be signed with the same key as the installed app. On Google Play, <X href={SRC.appSigning}>Play App Signing</X> is required for new apps: Google holds the app signing key, and you sign uploads with a separate key that can be reset if lost.</>,
            <><strong className={strong}>Where apps come from.</strong>{" "}In most countries, iOS apps come from the App Store. In <X href={SRC.appleEu}>the EU</X>, <X href={SRC.appleJapan}>Japan</X> and <X href={SRC.appleBrazil}>Brazil</X>, alternative app marketplaces are also available, and Apple notarizes the apps they carry. Android has always allowed other stores and direct installs. Google’s <X href={SRC.devVerification}>developer verification</X> rules began on September 30, 2026 in Brazil, Indonesia, Singapore and Thailand, with wider rollout planned for 2027.</>,
            <><strong className={strong}>Store deadlines.</strong>{" "}Since August 31, 2026, new apps and updates on Google Play <X href={SRC.targetApi}>must target Android 16</X>. Apple <X href={SRC.appleRequirements}>requires</X> uploads built with Xcode 26 and the iOS 26 SDK since April 28, 2026. Each new level brings stricter security defaults, so these deadlines are also security work.</>,
            <><strong className={strong}>A minimum supported version.</strong>{" "}The MASVS asks for <X href={SRC.masvsCode}>a mechanism for enforcing app updates</X>. Have the app send its version, and let the server refuse versions below a minimum with a clear “update required” screen. On Android, the <X href={SRC.inAppUpdates}>in-app updates API</X> can run the update inside the app. iOS has no equivalent system API, so the server-side check is the common base.</>,
            <><strong className={strong}>Code that arrives outside the store.</strong>{" "}Over-the-air updates for JavaScript bundles and server-driven screens are useful for fast fixes. They are also a way to deliver code, so they must be signed, served from your own infrastructure and kept within store rules.</>,
          ]}
        />
        <p className={prose}>
          Our guide on <A href="/blogs/how-to-publish-an-app">how to publish an app</A> covers store accounts, review and signing step by step. Keeping up with deadlines, SDK updates and fixes is the core of <A href="/software-development/software-maintenance-support">software maintenance and support</A>.
        </p>
      </Section>

      <Section id="ios-vs-android">
        <Header toc={TOC} id="ios-vs-android-heading" copy={{ kicker: "Comparison", title: "iOS vs Android security: where implementation differs", lead: "The two platforms protect apps in similar ways and expose those protections through different tools. Neither is secure by itself, and no single feature protects a whole app." }} />
        <Rows caption="iOS and Android security models compared for app developers, as of December 2026" head={["Area", "iOS", "Android", "What differs in practice"]} rows={PLATFORMS} minWidth="md:min-w-[940px]" />
        <h3 className={h3}>What this means for a project</h3>
        <List
          items={[
            <><strong className={strong}>One design, two implementations.</strong>{" "}The trust rules, the token design and the API are shared. Storage, biometrics, links, backups and integrity checks are written and tested separately for each platform.</>,
            <><strong className={strong}>Android needs more device testing.</strong>{" "}Hardware key storage and biometric quality vary by manufacturer and model. Our <A href={ANDROID}>Android app development</A> page explains how we choose test devices.</>,
            <><strong className={strong}>iOS needs attention to defaults.</strong>{" "}The Keychain is simple to use, which makes it easy to accept an accessibility setting or a file protection class without choosing it. Our <A href={IOS}>iOS app development</A> page lists what we check.</>,
            <><strong className={strong}>Cross-platform frameworks do not remove the difference.</strong>{" "}Flutter and React Native reach these features through plugins. See <A href="/blogs/native-or-cross-platform-app">native or cross-platform</A> for how that affects the choice.</>,
          ]}
        />
      </Section>

      <Section id="example">
        <Header toc={TOC} id="example-heading" copy={{ kicker: "Architecture", title: "A secure mobile application architecture: a worked example", lead: "This is an invented example, not a ClickMasters client project. It shows how the controls above fit together in one product." }} />
        <p className={prose}>
          A regional utility wants an app where customers see bills, pay them and manage several properties. It has native iOS and Android apps and one backend. The data includes names, addresses, payment references and usage history, so the team picks OWASP’s L2 and privacy profiles. Card details are entered on the payment provider’s screen and never reach the app’s own code.
        </p>
        <FlowDiagram />
        <List
          ordered
          items={[
            <><strong className={strong}>How the app authenticates.</strong>{" "}The app opens the system browser tab to the utility’s sign-in service, using the authorization code flow with PKCE. Customers sign in with a passkey, or a password and an authenticator code. The result returns on a Universal Link or App Link, so another app cannot claim the link.</>,
            <><strong className={strong}>How tokens are handled.</strong>{" "}The access token lasts a few minutes and stays in memory. The refresh token is rotated on every use. The server keeps one session record per device. If a retired refresh token appears again, the server ends that session and notifies the customer.</>,
            <><strong className={strong}>How data is protected locally.</strong>{" "}On iOS the refresh token is a Keychain item marked “this device only”. On Android it is encrypted with a Keystore key, in a file excluded from backup. The last bill is cached for offline viewing in app-private storage and removed at sign-out. Opening the app after a pause needs Face ID or a fingerprint, bound to a key as described above.</>,
            <><strong className={strong}>How the API enforces authorization.</strong>{" "}Every request names a property. The API takes the customer from the token and checks that this customer is linked to that property before reading anything. A role decides whether they may pay or only view. Responses contain only the fields the screen shows.</>,
            <><strong className={strong}>How communication is secured.</strong>{" "}TLS with the platform’s default checks, no exceptions in either configuration, and no unencrypted endpoints. The team decides against pinning for launch and records the reason: they change certificate providers too often to manage pins safely.</>,
            <><strong className={strong}>How security events are logged.</strong>{" "}The backend records sign-ins, failures, new devices, payments, refused permission checks and refresh-token reuse, with a customer ID, a session ID and the app version. Tokens, addresses and payment details are never written. The apps send crash reports with those fields removed.</>,
            <><strong className={strong}>How sessions are revoked.</strong>{" "}The account screen lists signed-in devices with a sign-out button for each. Changing the password or removing a passkey ends every other session. Support staff can end all sessions for a customer who reports a lost phone.</>,
            <><strong className={strong}>How updates and dependencies are managed.</strong>{" "}Each build runs static analysis, a dependency scan and a secret scan. SDKs are reviewed and updated monthly. The apps send their version with each request, and the server holds a minimum version that the team raises after a security fix.</>,
          ]}
        />
        <p className={prose}>
          None of these steps needs an unusual product. What makes the design hold is that each decision sits on the server and each secret has one defined home. An app built this way loses little when its code is read, because the code contains nothing worth stealing.
        </p>
      </Section>

      <Section id="testing">
        <Header toc={TOC} id="testing-heading" copy={{ kicker: "Verification", title: "Mobile app security testing and vulnerability assessment", lead: "Each testing method sees a different part of the system. A plan that names what each one covers, and what it misses, is worth more than any single tool." }} />
        <Rows caption="Security testing methods for mobile apps" head={["Method", "What it examines", "What it finds", "What it misses", "When"]} rows={TESTS} minWidth="md:min-w-[940px]" />
        <h3 className={h3}>Using the OWASP testing guide</h3>
        <p className={prose}>
          The <X href={SRC.mastg}>OWASP MASTG</X> is the reference for how to test each control. Its <X href={SRC.mastgV2}>version 2</X>, released in mid-2026, reorganized it into individually numbered tests, techniques, tools and demos, each linked to a weakness. Two points for anyone following older material: the downloadable <X href={SRC.checklistRemoved}>MAS checklist spreadsheet is no longer an official artifact</X>, and weakness IDs were <X href={SRC.masweV1}>renumbered once, in August 2026</X>, so IDs in older articles may point to the wrong item.
        </p>
        <p className={prose}>
          The guide’s <X href={SRC.mastgTools}>tool index</X> lists maintained tools for each job, including static analyzers, decompilers, intercepting proxies and instrumentation frameworks, and marks some older ones as deprecated. It also cautions that tools produce both false positives and false negatives. OWASP states that MASVS verification <X href={SRC.assessment}>cannot be completed with automated tools alone</X>.
        </p>
        <h3 className={h3}>How testing differs between iOS and Android</h3>
        <List
          items={[
            <><strong className={strong}>Reading the app.</strong>{" "}An Android package decompiles into code close to the original. An iOS app is compiled native code and takes more effort to read.</>,
            <><strong className={strong}>Running it under test.</strong>{" "}Android testers can use an emulator or a rooted device. iOS testing usually needs a jailbroken device, which exists for fewer system versions, or a build you sign for the tester.</>,
            <><strong className={strong}>Intercepting traffic.</strong>{" "}Current Android apps ignore certificate authorities the user installs, so a tester needs a debug build or a modified device. Plan for this by supplying test builds.</>,
            <><strong className={strong}>What to give a tester.</strong>{" "}Builds for both platforms, at least two accounts per role, the API documentation and a test environment. The more time they spend on logic and the less on setup, the more they find.</>,
          ]}
        />
        <p className={prose}>
          For the API part, our note on <A href="/resources/qa-testing/api-testing-postman-contract-ci/">API testing in CI</A> shows how to automate ownership tests so they run on every release. Device coverage is in our guide to <A href="/resources/qa-testing/mobile-app-testing-devices/">choosing devices for app testing</A>.
        </p>
      </Section>

      <Section id="mistakes">
        <Header toc={TOC} id="mistakes-heading" copy={{ kicker: "Lessons", title: "Common mobile app security mistakes" }} />
        <List
          ordered
          items={[
            <><strong className={strong}>Hardcoding API secrets in the app.</strong>{" "}Anything in the package can be read. Encoding or splitting a key delays this by minutes.</>,
            <><strong className={strong}>Storing tokens insecurely.</strong>{" "}Settings files, local web storage and unprotected databases are readable from a backup or a compromised device. Tokens belong in the Keychain or under a Keystore key.</>,
            <><strong className={strong}>Trusting client-side authorization.</strong>{" "}A hidden menu item is not a permission. If the server does not refuse the request, the function is open.</>,
            <><strong className={strong}>Logging sensitive information.</strong>{" "}A debug line that prints a request, left in a release build, sends tokens to the crash reporting service.</>,
            <><strong className={strong}>Using outdated dependencies.</strong>{" "}Known flaws in old SDK versions are public. Nobody needs to study your app to use them.</>,
            <><strong className={strong}>Assuming HTTPS makes the app secure.</strong>{" "}HTTPS protects data on the way. It does not check who is asking or what they may see.</>,
            <><strong className={strong}>Relying on obfuscation.</strong>{" "}It buys time against a reader. It protects nothing that should not have been in the app.</>,
            <><strong className={strong}>Ignoring deep links and WebViews.</strong>{" "}Both accept input from outside the app, and both are often added late for marketing or content with no security review.</>,
            <><strong className={strong}>Switching off certificate checks for testing.</strong>{" "}The override reaches production more often than anyone intends. Use debug-only settings.</>,
            <><strong className={strong}>Treating a biometric check as a yes or no.</strong>{" "}Without a key behind it, the check can be skipped on a modified device.</>,
            <><strong className={strong}>Having no way to end a session.</strong>{" "}If the only answer to a stolen phone is waiting for tokens to expire, the design is incomplete.</>,
            <><strong className={strong}>Leaving old app versions and old APIs running.</strong>{" "}A fix in the current version does not protect users of the last three.</>,
            <><strong className={strong}>Following old advice.</strong>{" "}SafetyNet, EncryptedSharedPreferences and blanket certificate pinning still appear in many guides. Check dates and the official pages.</>,
          ]}
        />
      </Section>

      <Section id="checklist">
        <Header toc={TOC} id="checklist-heading" copy={{ kicker: "Summary", title: "Mobile app security best practices: a checklist by stage", lead: "A short list to take into planning. It is a starting point for your own, not a replacement for the OWASP standard." }} />
        <Rows caption="Mobile app security checklist by project stage" head={["Stage", "What to confirm"]} rows={CHECKLIST} plain />
        <p className={prose}>
          For the web and server side of the same product, see our overview of the <A href="/resources/security-compliance/owasp-top-10-business-applications/">OWASP Top 10 for business applications</A>.
        </p>
      </Section>

      <Section id="questions">
        <Header toc={TOC} id="questions-heading" copy={{ kicker: "Quick answers", title: "Common questions about mobile app security" }} />
        <Questions items={QUESTIONS} />
      </Section>

      <Section id="sources">
        <Header toc={TOC} id="sources-heading" copy={{ kicker: "References", title: "Sources", lead: "Official documentation and standards from OWASP, the IETF, NIST, the W3C, the FIDO Alliance, the CA/Browser Forum, Apple and Google, read on December 31, 2026. These pages change often." }} />
        <Sources items={SOURCES} />
      </Section>

      <Section id="next">
        <Header toc={TOC} id="next-heading" copy={{ kicker: "Next step", title: "Write down the data, the users and the worst case", lead: "Three short lists are enough for a useful first conversation: what sensitive data the app handles, who signs in and with what, and what would hurt most if it went wrong." }} />
        <NextStep
          body={
            <>
              Send them to us and we will tell you which controls your app needs and which it can leave out. We build security into the design and the build. For sensitive apps we recommend an independent penetration test before launch, by a specialist firm of your choice. Our <A href="/about/security">security practices</A> are published. See our <A href={MOBILE}>mobile app development company</A> page for how we work, and the <A href={IOS}>iOS</A> and <A href={ANDROID}>Android</A> pages for each platform. The quote is free and in writing.
            </>
          }
          ctaLabel="Send us your idea"
          related={RELATED}
        />
      </Section>
    </ArticleShell>
  );
}
