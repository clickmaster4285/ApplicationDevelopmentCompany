# Cybersecurity Services: SEO audit and rewrite (2 January 2027)

## Outcome

| Item | Result |
|---|---|
| URL | `/services/cybersecurity-services`, **kept**. No redirect needed |
| Why not moved | Security applies to all software, not only to AI, data and cloud. The page is already listed in the AI, Data & Cloud menu and links to that page. A move adds a redirect without matching search intent better |
| Route | New static route. `app/services/[slug]` no longer generates this address, to avoid a conflicting path in the build |
| Canonical and sitemap | Self-canonical in code. Still listed in `sitemap_services.xml` through `content/services.ts`, with a new date |
| Main correction | Formal penetration tests are done by an independent firm. ClickMasters prepares, coordinates and fixes |

## What ClickMasters can claim

| Service on the page | Evidence in the repository |
|---|---|
| Security assessment and audit | Old page: "security audits and OWASP-aligned hardening". Teams & Modernization page: reviews against the OWASP Top 10, libraries and configuration |
| Vulnerability assessment | `/about/security`: dependency, static and secret scanning |
| Secure development | `/about/security`: threat modeling for sign-in, payment and upload features |
| Penetration test **support** | Old page: "penetration-test coordination and remediation". QA page: "coordinate formal third-party pentests". Backend page and mobile security article say the same |
| Compliance readiness | Old page: "compliance-driven security programs (SOC 2/HIPAA)" |
| Remediation | Old page and enterprise software page |

Monitoring, incident response, forensics and red teaming have no evidence. The page lists them as not included.

## Concerns named in the brief

| Concern | Found | Action |
|---|---|---|
| 500+ clients, 98% retention, 4.9/5, 24/7 support | Not on this page. "98% retention" is in `components/landingPage/Projects.tsx` and `app/case-studies/CaseStudiesClient.tsx` | Not used. Those files were outside this task |
| Client figures | "120+ clients", "150+ projects", founded 2014, from the shared header. No proof in the repository | Not repeated |
| Placeholder case studies and prices | None on the live page. An internal note asked for a real case study before indexing | No case study exists, so the page shows a method and a sample finding, labelled as invented |
| Security expertise | General statements without detail | Replaced with scope, deliverables and limits |
| Monitoring | "the monitoring that turns incidents into log entries" | Removed |
| Irrelevant content | Build-or-buy advice, license fees and "after launch" questions from a shared template | Removed |

## Scores

Self-assessment by the same assistant that wrote the page, not by an outside reviewer. Points are withheld for anything not tested.

| Category | Max | Old | New | Reason |
|---|---|---|---|---|
| Search intent and keywords | 15 | 6 | 12 | The old page had three lines about the service. The new one targets software companies. The broad term also attracts people looking for monitoring or office IT, which we do not offer |
| Content and coverage | 20 | 4 | 17 | Old text was mostly a shared template. New: services, comparison, example, process, deliverables, standards |
| Differentiation | 10 | 2 | 8 | Independence table, fix order, patch or cause. No proof of past security work |
| Accuracy and trust | 15 | 6 | 10 | Sources and honest limits added. No named expert, certification or case study |
| On-page SEO | 10 | 4 | 9 | Title, H1, description and headings rewritten |
| Internal links | 10 | 5 | 8 | Links in the text to services and guides. Many pages already linked here |
| UX and conversion | 10 | 4 | 7 | Two specific forms, sample finding, cards on small screens. Not viewed in a browser |
| Technical SEO and schema | 10 | 6 | 7 | WebPage, Service and BreadcrumbList. Build, rendering and speed not tested |
| **Total** | **100** | **37** | **78** | This does not predict rankings |

## Keywords

No keyword tool was connected, so this research is qualitative. The old record held "500000.0 avg monthly (Keyword Planner import)". It looks like a rounded range for a broad term, could not be checked, and was not used.

- **Primary: cybersecurity services.** Searches returned provider pages, which shows commercial intent, but many sell monitoring, compliance or office IT. Ranking for the broad term alone will be hard.
- **More realistic:** the same term combined with software, applications, SaaS or APIs, and application security assessment.
- **Not targeted: penetration testing services.** Searchers want a testing firm. The page explains the difference and links to the guide.

| Keyword or topic | Section |
|---|---|
| cybersecurity services, company | Title, H1, Services, Choosing a company, FAQ |
| application security services, assessment | Hero, Services, Assessment or pen test, FAQ |
| vulnerability assessment, and compared with penetration testing | Services, Assessment or pen test, FAQ |
| security audit, architecture review | Services, Assessment or pen test |
| secure software development, threat modeling | Services, Where security work fits |
| API and cloud security | Common risks, Fixing the cause, OWASP and NIST |
| remediation, retest | Services, Process, Fixing the cause |
| SaaS, startups, enterprise security review | Who it is for, When to assess, FAQ |
| compliance readiness, SOC 2, ISO 27001, HIPAA, GDPR | Services, SOC 2 section |
| cost, timeline, frequency | Cost and timeline, When to assess, FAQ |

| Nearby page | Owns |
|---|---|
| `/resources/security-compliance/penetration-testing-expectations` | How to buy a penetration test |
| Other `/resources/security-compliance/` guides | One standard each |
| `/ai-data-cloud-development/devops-services` | Automated security checks in the pipeline |
| `/services/qa-software-testing` | Testing, with security cases |

No service pages exist for penetration testing, vulnerability assessment, security audits, secure development, DevSecOps or compliance. None were created.

## Competitors

Pages were read through a tool that summarizes them, so small details may be missed. The Cobalt row comes from search results, because the address tried returned an error.

| Competitor | Strengths | Gaps we can use |
|---|---|---|
| [Bishop Fox](https://bishopfox.com/services/application-penetration-testing) | Method, timeline, 13 FAQs, large volume of work | No sample finding or prices |
| [NetSPI](https://www.netspi.com/netspi-ptaas/application-penetration-testing/) | Coverage by application type, 350+ staff | No FAQ, scope or timeline |
| [Cobalt](https://www.cobalt.io/services/application-security/pentest) | Two-week default, retest terms, OWASP methods | Platform for testing, not for repairs |
| [Rapid7](https://www.rapid7.com/services/security-consulting/penetration-testing-services/) | Known brand, Metasploit | No method, retest or FAQ |
| [Coalfire](https://coalfire.com/pen-testing-services) | Press coverage, client story | No method, deliverables or FAQ |
| [NCC Group](https://www.nccgroup.com/technical-assurance/application-security/) | Covers design, build and test | No deliverables, FAQ or retest terms |
| [Software Secured](https://www.softwaresecured.com/services/web-application-penetration-testing) | Strongest: price, sample report, retest for 12 months, case studies | Named standards not seen |
| [ScienceSoft](https://www.scnsoft.com/security) | Closest to us: develops software and implements fixes. ISO 27001, 23 years | No FAQ, phased method or retest terms |

**Where this page is stronger:** none of the pages was seen to explain when the buyer should use a different provider, why a scanner's order misleads, or how a patch differs from a lasting fix. **Where competitors are stronger:** proof. They show tester certifications, client stories, sample reports and sometimes prices.

## Facts checked

| Finding | Source |
|---|---|
| Top 10:2025 is the released version; "awareness document"; broken access control is first | [OWASP](https://owasp.org/www-project-top-ten/), [A01](https://top10.owasp.org/2025/A01_2025-Broken_Access_Control) |
| API Security Top 10, 2023 edition | [OWASP](https://api-security.owasp.org/editions/2023/en/0x11-t10) |
| ASVS 5.0.0, 30 May 2025; level 2 for most applications, about 70% of requirements | [OWASP](https://asvs.owasp.org/), [levels](https://github.com/OWASP/ASVS/blob/master/5.0/en/0x03-What-is-the-ASVS.md) |
| OWASP certifies nobody; testing without code or documents is discouraged | [OWASP](https://github.com/OWASP/ASVS/blob/master/5.0/en/0x04-Assessment_and_Certification.md) |
| WSTG 4.2 is the stable version; 5.0 is in development. The December 2020 date comes from search results | [OWASP](https://owasp.org/www-project-web-security-testing-guide/) |
| Reset links should work once | [OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html) |
| CSF 2.0, six functions, no certification | [NIST](https://www.nist.gov/cyberframework/faqs) |
| Definitions of penetration testing and vulnerability assessment | [NIST](https://csrc.nist.gov/glossary/term/penetration_testing), [NIST](https://csrc.nist.gov/glossary/term/vulnerability_assessment) |
| Secure Software Development Framework 1.1 (read, not cited on the page) | [NIST](https://csrc.nist.gov/projects/ssdf) |
| Secure by Design; list of exploited vulnerabilities | [CISA](https://www.cisa.gov/securebydesign), [CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) |
| CVSS base score measures severity, not risk | [FIRST](https://www.first.org/cvss/v4.0/user-guide) |
| Testing rules for AWS customers | [AWS](https://aws.amazon.com/security/penetration-testing/) |
| SOC 2 is an examination by a CPA | [AICPA](https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2) |
| HIPAA certification is not required; ISO issues no certificates | [HHS](https://www.hhs.gov/hipaa/for-professionals/faq/2003/are-we-required-to-certify-our-organizations-compliance-with-the-standards/index.html), [ISO](https://www.iso.org/certification.html). Read in search results only; the HHS page refused direct access |
| Article 32 requires regular testing | [GDPR](https://gdpr-info.eu/art-32-gdpr/) |
| FAQ rich results ended in May 2026 | [Google](https://developers.google.com/search/docs/appearance/structured-data/faqpage) |

## Second audit (2 January 2027)

| Limitation found | Fix | Source |
|---|---|---|
| Nothing on applications that use AI | Section added, with four checks | [OWASP 2026](https://genai.owasp.org/llm2026/llm012026-prompt-injection/) |
| The risk table missed two groups in the Top 10:2025: supply chain failures and mishandled exceptions | Row widened, row added | [OWASP](https://top10.owasp.org/2025) |
| PCI DSS was missing from the standards table, although the site has a guide | Row added. Its text is general knowledge, not read at the source | – |
| "Some standards set their own interval" gave no example | PCI DSS interval added. Wording confirmed through search extracts of the v4.0 questionnaire; v4.0.1 was not read | [PCI SSC](https://listings.pcisecuritystandards.org/documents/PCI-DSS-v4-0-SAQ-D-Merchant.pdf) |
| Readers may believe that HIPAA already requires yearly tests | Explained that this is a proposal. Its open status comes from secondary sources dated up to December 2026 | [Federal Register](https://www.federalregister.gov/documents/2025/01/06/2024-30983/hipaa-security-rule-to-strengthen-the-cybersecurity-of-electronic-protected-health-information) |
| "Most clients begin with" and "affects twenty others" had no evidence | Reworded | – |

## Third audit (2 January 2027)

| Limitation found | Fix | Source |
|---|---|---|
| The FAQ said that a penetration test only has value from an independent firm. PCI DSS 4.0 also accepts a qualified internal tester who is organizationally independent | FAQ corrected, explanation added | Requirement 11.4 as quoted by [Microsoft](https://learn.microsoft.com/en-us/entra/standards/pci-requirement-11); the PCI document itself was not read |
| Nothing on the EU Cyber Resilience Act, whose reporting duty began on 11 September 2026 | Section added. The advice on browser-only software rests on search extracts of Commission material, so it is worded with care. Needs a legal check | [Reporting](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting), [Summary](https://digital-strategy.ec.europa.eu/en/policies/cra-summary) |
| No advice for findings that cannot be fixed yet | Added | – |
| No mention of what the customer has to provide | "What we need from your team". To be confirmed by the delivery team | – |

Live site, read on 2 January 2027: the address still shows the old page, so this work is not released yet.

## Checks

| Check | Status |
|---|---|
| ESLint on the changed TypeScript files | Passed |
| Internal link targets | Checked in source |
| Title 59 characters, description about 150 | Checked |
| Type check and production build | **Not run**: refused in this environment |
| Rendering, mobile, console, hydration, forms, schema validator, speed | **Not run** |
| Canonical and robots tags on the live page | **Not confirmed**: the reading tool does not show them. The code sets a canonical and no noindex |

## Still open

1. Run the build. Then check the page at 375px, 768px and 1024px, and both forms.
2. Confirm with the delivery team: all seven services, the retest, the confidentiality agreement, immediate notice of serious findings, and a test for each fix.
3. Add proof: an approved security project, a named reviewer, any real certification, and a sample report.
4. The fintech page now says that an independent firm does the penetration test. `SoftwareMaintenanceSupportPage.tsx` now says "penetration test support".
   Recheck the HIPAA proposal every few months; the page says that no final version was found.
5. `content/case-studies.ts` claims a "HIPAA-compliant" platform with "Zero HIPAA compliance findings". Verify it or reword it.
6. Get volume and difficulty data from a keyword tool.
7. Recheck the OWASP versions when WSTG 5.0 is released.
