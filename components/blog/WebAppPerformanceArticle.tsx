// Blog article: web application performance optimization
// (/blogs/web-application-performance-optimization).
//
// A dedicated component rather than the generic markdown blog template, for
// the same reasons as CustomVsOffTheShelfArticle. The post is still registered
// in content/blogs.ts for the blog index, sitemap and "More articles" lists.
//
// Keyword ownership: this post targets "web application performance
// optimization" (informational). These stay with other pages:
//   "application performance optimization services" /services/application-performance-optimization
//   "web performance core web vitals"  /resources/best-practices/web-performance-core-web-vitals
//   "performance testing jmeter k6"    /resources/qa-testing/performance-testing-jmeter-k6
//   "monitoring observability stack"   /resources/cloud-devops/monitoring-observability-stack
//   "capacity planning"                /resources/architecture/capacity-planning
//   "frontend performance optimization" /web-development/frontend-development
// Research and audit: docs/SEO-BLOG-WEB-APPLICATION-PERFORMANCE-2026-12.md
//
// Claims policy: no client names, results, prices or timelines. The distributor
// and its timings are invented and labelled so. The timings must keep adding up:
// WATERFALL sums to 3,900 ms, and SUBTRACT, CEILINGS and RETEST are derived from it.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { canonicalUrl, SITE_URL } from "@/lib/site";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { OnThisPage, type TocItem } from "@/components/services/OnThisPage";
import { Header as SectionHeader, InlineCta, Section, Table, rowHead, td, th, wrap } from "@/components/services/ServicePageParts";
import { A, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const ARTICLE_PATH = "/blogs/web-application-performance-optimization";
const WEBAPP_PATH = "/web-development/web-application-development";
const FRONTEND_PATH = "/web-development/frontend-development";
const BACKEND_PATH = "/web-development/backend-development";
const FULLSTACK_PATH = "/web-development/full-stack-development";
const ARCHITECTURE_PATH = "/software-development/software-architecture-consulting";
const PERFORMANCE_PATH = "/services/application-performance-optimization";

const TITLE = "Web Application Performance Optimization: Find What Is Slow";
const DESCRIPTION =
  "Why is your web application slow? Split one request across browser, network, server and database, fix the largest part first, then prove that it worked.";
const H1 = "Web Application Performance Optimization: How to Find What Is Slow and Fix It";
export const PUBLISHED = "2026-12-29";
const MODIFIED = "2026-12-29";
const READ_TIME = "36 min read";

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blogs" },
  { name: "Web Application Performance", path: ARTICLE_PATH },
];

const TOC: TocItem[] = [
  { id: "what", label: "What it is" },
  { id: "request", label: "One request, end to end" },
  { id: "measure", label: "What to measure" },
  { id: "find", label: "Finding the bottleneck" },
  { id: "prioritize", label: "What to fix first" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
  { id: "network", label: "API and network" },
  { id: "caching", label: "Caching" },
  { id: "scaling", label: "Scaling" },
  { id: "testing", label: "Performance testing" },
  { id: "monitoring", label: "Monitoring" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "roadmap", label: "10-phase roadmap" },
  { id: "decide", label: "Optimize, refactor or rebuild" },
  { id: "help", label: "When to get help" },
  { id: "faq", label: "FAQs" },
  { id: "next", label: "Next steps" },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader {...props} toc={TOC} />;
}

/** External link with the article's link styling. */
function X({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const SCOPE: string[][] = [
  ["Website performance", "How quickly does a public page appear and settle?", "A visitor reading a product page"],
  ["Web application performance", "How quickly and reliably can someone finish a task?", "A clerk finding, editing and saving an order"],
  ["Backend performance", "How long does the server take to do the work, and how much can it do at once?", "The order search endpoint at 9 a.m. on Monday"],
];

const LIFECYCLE: { step: string; layer: string; does: string }[] = [
  { step: "1", layer: "Browser", does: "Handles the click, runs JavaScript and sends the request" },
  { step: "2", layer: "Network", does: "Carries the request to the server" },
  { step: "3", layer: "API", does: "Checks who is asking and whether the request is valid" },
  { step: "4", layer: "Backend", does: "Runs the business rules and decides what data is needed" },
  { step: "5", layer: "Database", does: "Finds, sorts and returns the rows" },
  { step: "6", layer: "Response", does: "Is built, compressed and sent back across the network" },
  { step: "7", layer: "Browser", does: "Reads the data and draws the screen" },
];

/** Invented timings in milliseconds, in the order they happen. */
const WATERFALL: { label: string; layer: string; ms: number }[] = [
  { label: "Click handled, request prepared", layer: "Browser", ms: 60 },
  { label: "Network round trip", layer: "Network", ms: 80 },
  { label: "Sign-in and permission checks", layer: "Backend", ms: 40 },
  { label: "Query: all open orders", layer: "Database", ms: 1450 },
  { label: "200 customer lookups, one by one", layer: "Database", ms: 400 },
  { label: "Credit status from an outside service", layer: "External", ms: 600 },
  { label: "Build the response", layer: "Backend", ms: 120 },
  { label: "Download the response", layer: "Network", ms: 350 },
  { label: "Read the data, draw 2,000 rows", layer: "Browser", ms: 800 },
];
// RETEST (below) starts from these figures too.
const TOTAL = WATERFALL.reduce((n, x) => n + x.ms, 0);
const fmt = (n: number) => n.toLocaleString("en-US");

const VITALS: string[][] = [
  ["Largest Contentful Paint (LCP)", "Loading: when the largest image or block of text in view appears", "2.5 s or less", "Slow server response, a main image the browser finds late, blocking CSS or scripts, content that waits for JavaScript"],
  ["Interaction to Next Paint (INP)", "Responsiveness: how long after a click, tap or key press the screen next updates", "200 ms or less", "Long JavaScript tasks, heavy event handlers, very large pages to redraw"],
  ["Cumulative Layout Shift (CLS)", "Stability: how much visible content jumps unexpectedly", "0.1 or less", "Images without dimensions, late banners, font swaps, content inserted above what someone is reading"],
];

const FRONTEND_METRICS: string[][] = [
  ["Time to First Byte (TTFB)", "Connection, redirects and server time before anything arrives", "A page can start quickly and still finish slowly"],
  ["First Contentful Paint (FCP)", "When the first text or image appears", "A logo or a spinner can count"],
  ["JavaScript execution time", "How long scripts occupy the browser", "A fast laptop hides it; test a mid-range phone"],
  ["Bundle size and image weight", "How much must be downloaded", "Small files can still be slow to run"],
  ["Hydration time", "How long the browser takes to make a page drawn by the server respond to clicks. Applies to frameworks such as React when used that way", "The page looks ready before it is"],
  ["Resource timing", "Which files wait, block or arrive late", "Your office network is not your users' network"],
];

const BACKEND_METRICS: string[][] = [
  ["API response time (p50, p95, p99)", "How long the typical request (p50) and the slowest few (p95, p99) take", "Mixing all endpoints in one figure hides the bad one"],
  ["Throughput", "Requests completed per second", "It can fall because users gave up"],
  ["Error rate", "Share of requests that fail or time out", "Fast failures make average latency look better"],
  ["Concurrency", "Requests in progress at the same moment", "It rises when requests slow down, even if traffic does not"],
  ["Query duration and count", "Time and number of queries per request", "Two hundred fast queries can cost more than one slow one"],
  ["Cache hit ratio", "Share of reads answered by the cache", "A high ratio can hide very slow misses"],
  ["Queue wait and processing time", "How long background work waits, then runs", "Fast jobs still finish late if they wait an hour"],
];

const WORKFLOWS: string[][] = [
  ["Search", "Pressing Enter", "Results visible and clickable"],
  ["Dashboard", "Opening the page", "The last figure people need is shown, not the first"],
  ["Form submission", "Pressing Save", "Saved, or a clear error"],
  ["File upload", "Choosing the file", "The file is ready to use, including any scan or processing"],
  ["Report", "Requesting it", "The report is open or downloaded"],
];

const SUBTRACT: { q: string; how: string; sum: string; result: string }[] = [
  { q: "Browser", how: "Time the user waited, minus the time of the request", sum: "3,900 − 3,040", result: "860 ms" },
  { q: "Network, and anything before the server's clock starts", how: "Time of the request, minus the server's own time", sum: "3,040 − 2,610", result: "430 ms" },
  { q: "Database", how: "Read from the server's trace, a timed record of each step", sum: "1,450 + 400", result: "1,850 ms" },
  { q: "Outside services", how: "Read from the server's trace", sum: "600", result: "600 ms" },
  { q: "Application code, and anything not recorded", how: "Server time, minus database and outside services", sum: "2,610 − 1,850 − 600", result: "160 ms" },
];

const STEPS: { step: string; body: string }[] = [
  { step: "Reproduce the problem", body: "Get the account, the record, the device and the time of day. \"It is slow\" often means one customer with ten years of data." },
  { step: "Record a baseline", body: "Decide where the task starts and ends. Time it several times, and note the build, the data size and the load." },
  { step: "Record it in the browser", body: "In DevTools, use the Performance panel to find long tasks, and the Network panel to see which requests wait for others and how much is sent." },
  { step: "Trace the slow request", body: "Follow it through the server to see code, queries and outside calls on one timeline." },
  { step: "Inspect the queries", body: "Count them, then read the plan for the most expensive." },
  { step: "Check the machines", body: "Look at CPU, memory, disk, connections and queues for the same minutes." },
  { step: "Name the main cause", body: "Write one sentence with a number in it. If you cannot, you are still guessing." },
  { step: "Change one thing and measure again", body: "Use the same task, data and load. Keep the change only if the number moved." },
];

const SYMPTOMS: { symptom: string; look: string; check: string }[] = [
  { symptom: "The first page loads slowly", look: "Server response time, blocking CSS and scripts, bundle size, main image, a page that appears before it can respond (hydration)", check: "Is TTFB most of the wait? If not, the cause is probably in the browser or in what it downloads" },
  { symptom: "The page appears, but buttons react late", look: "Long JavaScript tasks, too much re-rendering, heavy handlers, a slow API call with no visible feedback", check: "Record one click. Is the browser busy running code, or waiting for a reply?" },
  { symptom: "One dashboard or report is slow", look: "Query plans, missing indexes, repeated queries, large results, heavy totals, work done while the user waits", check: "How many queries does it run, and how many rows do they read compared with the number shown?" },
  { symptom: "Slow only at busy times", look: "Database connections, CPU, locks, queue backlogs, limits on outside services", check: "Which resource fills up first, before response times rise?" },
  { symptom: "Slow only for some customers", look: "Amount of data per customer, permission checks, distance from the server, older devices", check: "Open the same screen as a small customer and as a large one" },
  { symptom: "Slower every month", look: "Data growth, queries that read whole tables, paging deep into lists, unused indexes, bloated bundles", check: "Compare rows read by the same query now and in an older copy" },
  { symptom: "Suddenly slower", look: "A release, a configuration change, a changed query plan, a provider's incident", check: "What changed just before? Put releases on the same chart as response times" },
  { symptom: "Occasional long waits", look: "Cold starts, cache misses, locks, retries, memory cleanup, scheduled jobs", check: "Trace the slow requests themselves. An average cannot show them" },
];

const LAYERS: string[][] = [
  ["Browser rendering", "Content jumps, scrolling stutters, long lists freeze", "Show fewer rows, reserve space, size images", "Repeat the DevTools recording on the same device"],
  ["Frontend JavaScript", "Clicks are ignored for a moment, typing lags", "Split the work, load less, update less", "INP from real users, for the same screen"],
  ["Network", "Fine in the office, slow on the road or abroad", "Send less, ask fewer times, serve files from nearby", "Test from the affected location and connection"],
  ["API handling", "Every endpoint is a little slow, or some users are refused", "Make shared sign-in checks cheaper, correct limits set too low", "p95 of the same endpoint before and after"],
  ["Backend logic", "Server time is high while queries are quick", "Remove work, run independent calls together", "Profile the same input again"],
  ["Database", "Slower as data grows, or for large customers", "Rewrite the query, add a suitable index, page results", "Read the new plan, with production-size data"],
  ["External services", "Slow at random, with nothing wrong on your side", "Set timeouts, call later or less often, plan a fallback", "Slow the provider down in a test, then watch your app"],
  ["Background jobs", "Emails, exports or totals arrive late", "Separate queues, smaller jobs, more workers", "Age of the oldest job at the busiest hour"],
  ["Infrastructure", "Everything slows down together, usually at peak", "Remove waste, then add the resource that ran out", "Load test at the peak you expect"],
];

const CEILINGS: { fix: string; time: string; save: string; verdict: string }[] = [
  { fix: "Send 50 orders per page, not 2,000", time: "Lookups, response, download, drawing", save: "Most of 1,670 ms", verdict: "First. One change shrinks four steps" },
  { fix: "Index the open orders, newest first", time: "Orders query", save: "Most of 1,450 ms", verdict: "Second. Confirm with the query plan" },
  { fix: "Check credit when an order is opened", time: "Credit service", save: "600 ms", verdict: "Third. The wait moves to another screen, so ask the business first" },
  { fix: "Fetch the customers in one query, not 200", time: "Lookups", save: "Most of 400 ms", verdict: "Later. Paging already removes most of this" },
  { fix: "Serve the app's files from a content delivery network (CDN)", time: "None of the steps in this request", save: "0 ms here", verdict: "Useful for the first visit, not for this complaint" },
  { fix: "Add a second application server", time: "None, when the system is quiet", save: "0 ms here", verdict: "Only helps if requests are queuing for a server" },
];

/** Same nine steps as WATERFALL, re-measured after each fix. Each column must sum to its last row. */
const RETEST: string[][] = [
  ["Orders query", "1,450", "1,450", "10", "10"],
  ["Customer lookups", "400", "100", "100", "100"],
  ["Credit service", "600", "600", "600", "0"],
  ["Build and download the response", "470", "30", "30", "30"],
  ["Draw the rows", "800", "90", "90", "90"],
  ["Everything else", "180", "180", "180", "180"],
  ["Total wait (ms)", "3,900", "2,450", "1,010", "410"],
];

const FRONTEND_FIXES: { t: string; when: string; how: ReactNode }[] = [
  { t: "Split code by screen", when: "The first screen downloads code for screens nobody has opened", how: <>Load each route&rsquo;s code when it is needed. <X href="https://web.dev/articles/reduce-javascript-payloads-with-code-splitting">Code splitting</X> shortens startup, but too many tiny files add round trips.</> },
  { t: "Remove unused code", when: "The bundle analyzer shows libraries used once, or twice in different versions", how: "Drop or replace them. Build tools can leave out unused parts automatically (tree shaking), but only if the library is packaged to allow it." },
  { t: "Break up long tasks", when: "Clicks wait while a script runs", how: <>Any task over 50 milliseconds counts as <X href="https://web.dev/articles/optimize-long-tasks">long</X>. Pause between pieces of work, or move heavy calculation to a web worker, which runs beside the page instead of blocking it.</> },
  { t: "Render less", when: "One keystroke updates the whole page, or a table draws thousands of rows", how: <>Keep state near the component that uses it, and draw only visible rows. React advises using <X href="https://react.dev/reference/react/useMemo">memoization</X> where a calculation is noticeably slow, not everywhere.</> },
  { t: "Fix images", when: "Images are most of the download, or the main image is what appears last", how: <>Serve the displayed size in AVIF or WebP where supported. Lazy-load what is further down, but <X href="https://web.dev/articles/optimize-lcp">never the main image</X>.</> },
  { t: "Unblock the first paint", when: "The server answered, but the screen stays blank", how: "Defer scripts that are not needed yet, load only the CSS the page uses, and preload the one font or image that matters. Preloading everything helps nothing." },
  { t: "Stop the jumping", when: "CLS is high, or people click the wrong thing", how: <>Give images, embeds and late content <X href="https://web.dev/articles/optimize-cls">reserved space</X>, and choose a fallback font of similar width.</> },
  { t: "Question every third-party script", when: "Chat, analytics and tag managers fill the recording", how: "Give each one an owner and a reason. Remove it, delay it or load it only where it is used." },
];

const PLAN = `EXPLAIN (ANALYZE)
SELECT id, customer_id, total, ordered_at
FROM orders
WHERE status = 'open'
ORDER BY ordered_at DESC, id DESC
LIMIT 50;

-- Simplified output
Limit  (actual time=1449.1..1449.2 rows=50)
  -> Sort  (actual time=1449.1..1449.1 rows=50)
       Sort Key: ordered_at DESC, id DESC
     -> Seq Scan on orders  (actual time=0.1..1447.3 rows=2000)
          Filter: (status = 'open')
          Rows Removed by Filter: 4998000`;

const INDEX_SQL = `CREATE INDEX CONCURRENTLY orders_status_recent
ON orders (status, ordered_at DESC, id DESC);

-- Next page: continue after the last row shown,
-- instead of skipping rows with OFFSET.
SELECT id, customer_id, total, ordered_at
FROM orders
WHERE status = 'open'
  AND (ordered_at, id) < (:last_ordered_at, :last_id)
ORDER BY ordered_at DESC, id DESC
LIMIT 50;`;

const CACHES: string[][] = [
  ["Browser", "Files with a version in their name, such as app.4f9c.js", "Very long, because a new version gets a new name", "Reusing a name for changed content"],
  ["CDN", "Public files and pages that are the same for everyone", "Set by you, or cleared on release", "Storing one person's page and serving it to another"],
  ["Application or object cache", "Results that are costly to build and read often", "An expiry time, plus removal when the data changes", "Forgetting one of the places that changes the data"],
  ["Precomputed results in the database", "Daily totals and report summaries", "Rebuilt on a schedule or after changes", "Showing yesterday's total without saying so"],
  ["The database's own memory", "Recently used data, managed for you", "Automatic", "Testing twice and measuring only the second, warm run"],
];

const TESTS: string[][] = [
  ["Load test", "Does it meet its targets at the busiest hour we expect?", "Before a release that affects important journeys"],
  ["Stress test", "What gives way first above that level, and does it recover?", "When setting limits or planning growth"],
  ["Spike test", "What happens when traffic jumps within a minute?", "Before a sale, a deadline or a mass email"],
  ["Endurance (soak) test", "Does it get slower over hours, for example from a memory leak?", "After large changes, or when restarts \"fix\" things"],
  ["Database benchmark", "How do these queries behave with next year's data?", "Before changing an index or a table"],
];

const BUDGET: string[][] = [
  ["JavaScript for the first screen", "200 KB compressed", "A library nobody questioned"],
  ["Order search on the server, p95", "400 ms with production-size data", "A slower query or a new outside call"],
  ["Queries to build the order list", "5", "An N+1 query, even when test data is too small to feel it"],
  ["Rows returned to the browser", "50", "A list that lost its paging"],
];

const CHECKLIST: string[] = [
  "The question is written down, with a pass or fail number, before the test starts.",
  "The mix of actions matches real use, including writes, searches and large customers.",
  "The database holds a realistic number of rows, spread unevenly as in real life.",
  "Test data is generated or anonymized. It is not a raw copy of customer records.",
  "Users, search terms and records vary.",
  "The environment resembles production, and every difference is noted.",
  "Requests arrive at a set rate, so a slow system does not quietly receive less traffic.",
  "Percentiles, errors, throughput and server resources are recorded for the same period.",
  "The load generator itself was not the bottleneck.",
  "Outside providers are replaced by stand-ins, or have agreed to the test.",
  "The test was run before and after the change, more than once.",
];

const SIGNALS: string[][] = [
  ["Metrics", "Is something wrong, and since when?", "p95 for order search rose at 09:10"],
  ["Traces", "Where in the request does the time go?", "One query takes most of it, and only for three customers"],
  ["Logs", "What exactly happened?", "Those customers used a filter added on Tuesday"],
];

const TOOLS: { t: string; use: string; limit: string }[] = [
  { t: "Chrome DevTools", use: "Finding out why one page or click is slow on your machine", limit: "One device, one user" },
  { t: "Lighthouse", use: "Catching regressions in a repeatable page-load test", limit: "A simulated visit. Compare several runs, never one with one" },
  { t: "PageSpeed Insights", use: "Comparing that test with Chrome data from real users, for public pages", limit: "Signed-in screens and quiet pages usually have no user data" },
  { t: "OpenTelemetry", use: "Collecting traces, metrics and logs in a format many products accept", limit: "It collects data. You still need somewhere to store and view it" },
  { t: "APM platforms", use: "Seeing slow endpoints, queries and errors together", limit: "Usually keeps a sample of requests, so check that slow ones are kept" },
  { t: "Query analyzers", use: "Ranking queries by total time and reading their plans", limit: "Shows the query, not which screen asked for it" },
];

const MISTAKES: { m: string; c: string; p: string }[] = [
  { m: "Treating the Lighthouse score as the goal", c: "The score rises while the slow screen, behind the sign-in, stays slow", p: "Set targets for journeys, and use Lighthouse to catch regressions" },
  { m: "Improving only the home page", c: "The pages people use all day are ignored", p: "List the five most used screens and start there" },
  { m: "Never reading a query plan", c: "Indexes are added by guesswork, and some are never used", p: "Attach the plan to every database change" },
  { m: "Buying servers before finding the cause", c: "The bill grows and the wait returns", p: "Name the resource that ran out first" },
  { m: "Testing only on office Wi-Fi and new laptops", c: "Field staff see a different product", p: "Test a mid-range phone on a slow connection" },
  { m: "Stopping after the release", c: "The gain disappears a little with every release", p: "Keep the measurement running and give it an owner" },
];

const ROADMAP: { phase: string; act: string; out: string }[] = [
  { phase: "Establish the baseline", act: "Time the tasks people use and complain about most, and set a target for each", out: "A short table of p50 and p95 that everyone accepts" },
  { phase: "Find the largest bottlenecks", act: "Split the slowest journeys by layer and rank the fixes by ceiling", out: "An ordered list with a number beside each item" },
  { phase: "Fix the frontend", act: "Load less, draw less, reserve space", out: "Better LCP, INP and CLS for real users on ordinary devices" },
  { phase: "Fix request processing", act: "Combine calls, set timeouts, use background jobs", out: "Endpoints that no longer depend on the slowest helper" },
  { phase: "Fix the database", act: "Rewrite, index and page the queries with the most total time", out: "Response time that rises slowly as data grows" },
  { phase: "Review caching and delivery", act: "Cache costly, repeated results, each with an expiry and a safe key", out: "Less load, without wrong answers" },
  { phase: "Add capacity where justified", act: "Add the resource that runs out first, and set limits on the rest", out: "A known limit instead of a hoped-for one" },
  { phase: "Load test the journeys that matter", act: "Test at the expected peak, fix what gives way, run it again", out: "A written result to compare with next time" },
  { phase: "Monitor in production", act: "Alert on slow tasks and errors, and record each release", out: "You know before customers call" },
  { phase: "Prevent regressions", act: "Put a performance budget in the build", out: "Slow changes caught before release" },
];

const DECIDE: string[][] = [
  ["What you know", "One or two measured causes", "The same kind of cause keeps returning in different places", "A required result the current design cannot reach, shown by a test"],
  ["The design", "Suits the job", "Suits the job, but parts are tangled", "Prevents something the business needs"],
  ["Typical work", "A query, an index, a page size, a background job", "Separate reporting from daily work, or split up one overloaded module", "Replace the system, preferably in stages"],
  ["Main risk", "Treating a symptom", "Changing behavior by accident without tests", "Years of business rules forgotten, and two systems to run"],
];

const FAQS = [
  {
    question: "Why is my web application slow?",
    answer:
      "Start with when it is slow. If it is slow even when nobody else is using it, one request is doing too much or waiting on something slow, often a query, an outside service or the browser itself. If it is slow only at busy times, requests are probably waiting for something limited, such as a database connection. If it began on a particular day, look at what was released.",
  },
  {
    question: "How do I measure web application performance?",
    answer:
      "Pick one task, such as finding an order, and time it from the click to a usable screen. Then record how much of that was the server and how much was the database. Repeat for your most used screens. Collect the same timings from real users, because your own device and connection are not typical.",
  },
  {
    question: "Does caching always improve performance?",
    answer:
      "No. It helps when the same costly result is read often and changes rarely. If most requests ask for something different, a cache adds a step and saves little. It can also show old data, so it needs a rule for when each entry expires or is cleared.",
  },
  {
    question: "What is the difference between load testing and stress testing?",
    answer:
      "A load test checks that the application meets its targets at the traffic you expect. A stress test goes beyond that level on purpose, to learn what fails first and whether the system recovers. Run the load test first: there is little point in finding the limit of a system that already misses its normal target.",
  },
  {
    question: "How can I reduce API response time?",
    answer:
      "Trace one slow request and work on its largest part. Common fixes are returning fewer rows and fields, replacing repeated queries with one, running independent calls together, and moving emails, exports and similar work to a background job. Our [API-first development guide](/blogs/api-first-development) covers designing endpoints around the screens that use them.",
  },
  {
    question: "When should I scale my web application?",
    answer:
      "When measurements show that a specific resource is running out at a level of traffic you expect, and the obvious waste has been removed. Scale that resource, not everything. Our [capacity planning guide](/resources/architecture/capacity-planning) covers planning ahead of growth.",
  },
  {
    question: "How often should web application performance be tested?",
    answer:
      "Check page weight and key endpoints on every change, because small tests are cheap to automate. Run a full load test before releases that affect important journeys and before known busy periods. Keep production monitoring on all the time, and repeat the database benchmark as data grows.",
  },
];

const RELATED_READING: LinkItem[] = [
  { label: "Core Web Vitals guide", href: "/resources/best-practices/web-performance-core-web-vitals" },
  { label: "Performance testing with JMeter and k6", href: "/resources/qa-testing/performance-testing-jmeter-k6" },
  { label: "Monitoring and observability", href: "/resources/cloud-devops/monitoring-observability-stack" },
  { label: "Background jobs and queues", href: "/resources/software-engineering/background-jobs-queues" },
  { label: "How to modernize legacy systems", href: "/blogs/how-to-modernize-legacy-systems" },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Web application development", href: WEBAPP_PATH },
  { label: "Frontend development", href: FRONTEND_PATH },
  { label: "Backend development", href: BACKEND_PATH },
  { label: "Full-stack development", href: FULLSTACK_PATH },
  { label: "Application performance optimization", href: PERFORMANCE_PATH },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const webAppPerformanceMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(ARTICLE_PATH) },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  authors: [{ name: "ClickMasters", url: `${SITE_URL}/` }],
  openGraph: {
    type: "article",
    url: canonicalUrl(ARTICLE_PATH),
    siteName: "ClickMasters",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    publishedTime: PUBLISHED,
    modifiedTime: MODIFIED,
    authors: ["ClickMasters"],
    section: "Software Development",
    tags: ["Web application performance", "Performance testing", "Database performance", "API response time", "Core Web Vitals"],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function JsonLd() {
  const url = canonicalUrl(ARTICLE_PATH);
  // BlogPosting + BreadcrumbList. No FAQPage: FAQ rich results are limited to
  // government and health sites, and the rest of the site follows that rule.
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      websiteJsonLd(),
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: H1,
        description: DESCRIPTION,
        url,
        mainEntityOfPage: url,
        image: { "@type": "ImageObject", url: `${url}/opengraph-image`, width: 1200, height: 630 },
        datePublished: PUBLISHED,
        dateModified: MODIFIED,
        inLanguage: "en-US",
        author: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "ClickMasters", url: `${SITE_URL}/` },
        publisher: { "@id": ORGANIZATION_ID },
        isPartOf: { "@id": WEBSITE_ID },
        articleSection: "Software Development",
        keywords: ["web application performance optimization", "web application performance", "performance bottlenecks", "API response time", "database performance", "load testing"],
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      { ...breadcrumbJsonLd(CRUMBS), "@id": `${url}#breadcrumb` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/* ------------------------------------------------------------------ */
/* Page pieces                                                         */
/* ------------------------------------------------------------------ */

const prose = "mt-5 max-w-3xl text-base leading-relaxed text-white/65";
const strong = "font-medium text-white/85";
const h3 = "mt-12 max-w-3xl text-xl font-medium tracking-tight text-white/90";

function List({ items, ordered = false }: { items: ReactNode[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className="mt-5 max-w-3xl space-y-3 text-base leading-relaxed text-white/65">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          {ordered ? (
            <span aria-hidden="true" className="w-5 shrink-0 font-mono text-sm leading-[1.85] text-cyan-200">{i + 1}</span>
          ) : (
            <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/70" />
          )}
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </Tag>
  );
}

/**
 * A table whose first column is a row header. On phones, text tables become
 * stacked rows with each value labelled. The explicit roles keep the table
 * readable to assistive technology once CSS changes the display type.
 */
function Rows({ caption, head, rows, minWidth }: { caption: string; head: string[]; rows: ReactNode[][]; minWidth: string }) {
  return (
    <div className="relative mt-10 rounded-2xl border border-white/10 md:overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
      <table role="table" className={`block w-full border-collapse md:table ${minWidth}`}>
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="sr-only bg-white/[0.03] md:not-sr-only md:table-header-group">
          <tr role="row">
            {head.map((h, i) => (
              <th key={i} role="columnheader" scope="col" className={th}>{h || <span className="sr-only">Question</span>}</th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block divide-y divide-white/[0.08] md:table-row-group">
          {rows.map((r, i) => (
            <tr key={i} role="row" className="block px-5 py-5 md:table-row md:p-0">
              <th role="rowheader" scope="row" className="block text-left text-base font-medium leading-snug text-white/90 md:table-cell md:px-5 md:py-4 md:align-top md:text-sm md:leading-relaxed md:text-white/85">{r[0]}</th>
              {r.slice(1).map((c, j) => (
                <td key={j} role="cell" className="mt-2.5 block text-sm leading-relaxed text-white/65 md:mt-0 md:table-cell md:px-5 md:py-4 md:align-top">
                  <span aria-hidden="true" className="block text-xs text-cyan-200/80 md:hidden">{head[j + 1]}</span>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A table of figures. It stays side by side and scrolls, so columns can be compared. */
function Figures({ caption, head, rows, minWidth }: { caption: string; head: string[]; rows: ReactNode[][]; minWidth: string }) {
  return (
    <>
      <Table caption={caption} minWidth={minWidth} head={head}>
        {rows.map((r, i) => (
          <tr key={i}>
            <th scope="row" className={rowHead}>{r[0]}</th>
            {r.slice(1).map((c, j) => (
              <td key={j} className={td}>{c}</td>
            ))}
          </tr>
        ))}
      </Table>
      <p className="mt-3 text-xs text-white/50 md:hidden">Scroll the table sideways to see all columns.</p>
    </>
  );
}

function CodeBlock({ title, code }: { title: string; code: string }) {
  return (
    <div className={`${s.cardBase} mt-6 min-w-0 max-w-3xl p-5`}>
      <p className="text-sm font-medium text-white/85">{title}</p>
      <pre
        tabIndex={0}
        role="region"
        aria-label={title}
        className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-[13px] leading-relaxed text-cyan-50/85"
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}

/** Label and value pairs inside a card. */
function Facts({ items }: { items: [string, string][] }) {
  return (
    <dl className="mt-3 space-y-1.5 text-sm leading-relaxed text-white/60">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt className="inline text-white/85">{k}: </dt>
          <dd className="inline">{v}.</dd>
        </div>
      ))}
    </dl>
  );
}

/** Second-level detail in a card, open on demand. Works without JavaScript. */
function More({ label, of, children }: { label: string; of?: string; children: ReactNode }) {
  return (
    <details className="group/more mt-3">
      <summary className="cursor-pointer list-none py-1 text-sm text-cyan-200 hover:text-white [&::-webkit-details-marker]:hidden">
        {label}
        {of && <span className="sr-only"> for {of}</span>}{" "}
        <span aria-hidden="true" className="inline-block transition-transform group-open/more:rotate-180">▾</span>
      </summary>
      {children}
    </details>
  );
}

/** The path of one request, with the two side branches that surprise people. */
function LifecycleDiagram() {
  return (
    <figure className="mt-10">
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-7">
        <ol className="grid gap-2 lg:grid-cols-7 lg:gap-3">
          {LIFECYCLE.map((x, i) => (
            <li key={x.step} className="relative rounded-xl border border-white/10 bg-black/40 p-4 lg:p-3">
              <p className="flex items-center gap-2 text-sm font-medium text-white/90">
                <span aria-hidden="true" className="font-mono text-xs text-cyan-200">{x.step}</span>
                {x.layer}
              </p>
              <p className="mt-1 text-sm leading-snug text-white/60 lg:mt-2 lg:text-[13px]">{x.does}</p>
              {i < LIFECYCLE.length - 1 && (
                <span aria-hidden="true" className="absolute -bottom-3 left-6 z-10 text-xs text-cyan-300 lg:-right-[0.7rem] lg:bottom-auto lg:left-auto lg:top-3">
                  <span className="lg:hidden">↓</span>
                  <span className="hidden lg:inline">→</span>
                </span>
              )}
            </li>
          ))}
        </ol>
        <div className="mt-6 grid gap-3 border-t border-white/10 pt-5 md:grid-cols-3">
          {[
            ["From step 4: external services", "Payment, credit or shipping providers. The user waits if the backend waits."],
            ["From step 4: background jobs", "Emails, exports and syncing. The user does not wait, so delays here are easy to miss."],
            ["Under every step: infrastructure", "CPU, memory, disk and connections, shared with everyone else using the app."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-xl border border-dashed border-cyan-300/30 px-4 py-3">
              <p className="text-sm font-medium text-white/85">{t}</p>
              <p className="mt-1 text-sm leading-snug text-white/60">{d}</p>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-white/55">The path of one request, from the click to the finished screen.</figcaption>
    </figure>
  );
}

/** One request as a waterfall: each bar starts where the previous one ended. */
function Waterfall() {
  const starts = WATERFALL.map((_, i) => WATERFALL.slice(0, i).reduce((n, x) => n + x.ms, 0));
  return (
    <figure className="mt-10">
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-7">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-300/80">Illustrative example, invented timings</p>
        <p className="mt-2 text-lg font-medium text-white/90">Where {fmt(TOTAL)} milliseconds went</p>
        <ol className="mt-5 space-y-3 md:space-y-2">
          {WATERFALL.map((x, i) => (
            <li key={x.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 md:grid-cols-[17rem_minmax(0,1fr)_4.5rem]">
              <span className="text-sm leading-snug text-white/80">
                {x.label} <span className="text-white/50">({x.layer})</span>
              </span>
              <span className="text-right font-mono text-sm tabular-nums text-white/85 md:order-last">{fmt(x.ms)} ms</span>
              <span aria-hidden="true" className="relative col-span-2 h-3 rounded bg-white/[0.04] md:col-span-1">
                <span
                  className="absolute inset-y-0 min-w-[3px] rounded bg-cyan-500"
                  style={{ left: `${(starts[i] / TOTAL) * 100}%`, width: `${(x.ms / TOTAL) * 100}%` }}
                />
              </span>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="mt-3 text-sm text-white/55">
        Each bar starts when the previous step ends. The round trip is drawn as one step, though half of it happens on the way back.
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function WebAppPerformanceArticle() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#050505] text-white">
      <JsonLd />

      {/* Hero */}
      <header className="relative overflow-hidden pb-16 pt-32 md:pt-36">
        <div aria-hidden="true" className="grid-pattern absolute inset-0 opacity-60" />
        <div aria-hidden="true" className="floating-orb -left-32 top-10 h-[420px] w-[420px] bg-sky-500/15" />
        <div className={`${wrap} relative`}>
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/60">
              {CRUMBS.map((crumb, i) => (
                <li key={crumb.path} className="flex items-center gap-1.5">
                  {i === CRUMBS.length - 1 ? (
                    <span aria-current="page" className="text-white/75">
                      {crumb.name}
                    </span>
                  ) : (
                    <>
                      <HoverPrefetchLink href={crumb.path} className="transition-colors hover:text-white">
                        {crumb.name}
                      </HoverPrefetchLink>
                      <ChevronRight aria-hidden="true" className="h-3 w-3 text-white/25" />
                    </>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p className={s.eyebrow}>Blog · Software development</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight md:text-[3.2rem]">{H1}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-white/65">
            To make a slow web application faster, time one real task, find out which layer takes the time, fix the largest part
            and measure again. This guide shows how, using one example throughout. A clerk opens the order list and waits
            almost four seconds, sixty times a day. The home page scores well in every speed test, because the time is going into a
            database query and 2,000 table rows nobody reads.
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/55">
            <span>By the ClickMasters team</span>
            <span aria-hidden="true">·</span>
            <span>
              Published <time dateTime={PUBLISHED}>December 29, 2026</time>
            </span>
            <span aria-hidden="true">·</span>
            <span>{READ_TIME}</span>
          </p>
        </div>
      </header>

      {/* Body */}
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_17rem] xl:gap-12`}>
        <aside aria-label="Table of contents" className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <OnThisPage items={TOC} />
          </div>
        </aside>
        <article className="min-w-0 xl:order-1">
          <details className="mb-2 rounded-2xl border border-white/10 bg-white/[0.02] xl:hidden">
            <summary className="cursor-pointer list-none px-5 py-4 text-sm font-medium text-white/80 [&::-webkit-details-marker]:hidden">
              On this page <span aria-hidden="true" className="text-white/60">▾</span>
            </summary>
            <ol className="grid gap-1 px-5 pb-5 text-sm sm:grid-cols-2">
              {TOC.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="block py-1.5 text-white/65 transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          {/* Short answer */}
          <aside aria-labelledby="short-answer" className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-6 md:p-7">
            <p id="short-answer" className="text-lg font-medium text-white/90">The short answer</p>
            <List
              items={[
                <><strong className={strong}>Time a task, not a page.</strong> Pick one that people complain about, and measure from the click to a usable screen.</>,
                <><strong className={strong}>Split that time by layer.</strong> Browser, network, application code, database and outside services should add up to the whole wait.</>,
                <><strong className={strong}>Work on the largest part you can remove.</strong> A fix can never save more time than the step it touches takes.</>,
                <><strong className={strong}>Separate slow from overloaded.</strong> Slow when quiet usually means a request does too much or waits on something slow. Slow only when busy usually means requests are waiting for something they share.</>,
                <><strong className={strong}>Change one thing, then measure again</strong> with the same data and load.</>,
              ]}
            />
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-white/60">
              Short on time? For a business decision, read <A href="#request">the example</A>,{" "}
              <A href="#prioritize">what to fix first</A> and <A href="#decide">optimize or rebuild</A>. To diagnose a slow
              screen today, go to <A href="#find">finding the bottleneck</A>.
            </p>
          </aside>

          {/* What */}
          <Section id="what">
            <Header
              id="what-heading"
              copy={{
                kicker: "Definition",
                title: "What is web application performance optimization?",
                lead: "Web application performance optimization is the work of finding where people wait in an application, removing the cause, and confirming that the wait became shorter and stayed that way. It covers every layer: the browser, the network, the server code, the database and any outside services.",
              }}
            />
            <p className={prose}>
              The word &ldquo;application&rdquo; matters. People visit a website to read. They use an application to get
              something done, often signed in, with their own data, many times a day. A two-second delay on a page seen once is
              an annoyance. The same delay on a screen used sixty times a day is two minutes of paid waiting per person.
            </p>
            <Rows
              caption="Website, web application and backend performance compared"
              head={["Type", "The question it answers", "Example"]}
              rows={SCOPE}
              minWidth="md:min-w-[620px]"
            />
            <p className={prose}>
              Work on the frontend alone cannot fix every slow application. If the server needs three seconds to answer, a lighter
              page only makes the waiting screen appear sooner.
            </p>
          </Section>

          {/* One request */}
          <Section id="request">
            <Header
              id="request-heading"
              copy={{
                kicker: "The path",
                title: "Where does the time go? One request, end to end",
                lead: "A click that needs data travels from the browser, across the network, to the server and its database, and back to be drawn on screen. Any stop on the way can hold it up. Knowing the stops tells you where to put the stopwatch.",
              }}
            />
            <LifecycleDiagram />
            <p className={prose}>
              Now the example used throughout this guide. A wholesale distributor&rsquo;s staff open a list of open orders.
              There are five million orders in the database, and 2,000 of them are open. The screen takes 3.9 seconds, even early in
              the morning when nobody else is working.
            </p>
            <Waterfall />
            <p className={prose}>
              Two things stand out. Images, the usual first suspect, do not appear at all. And the slowest step, at 1,450
              milliseconds, is well under half of the wait. Making that query instant would still leave the clerk waiting almost
              two and a half seconds.
            </p>
          </Section>

          {/* Measure */}
          <Section id="measure">
            <Header
              id="measure-heading"
              copy={{
                kicker: "Measurement",
                title: "How to measure web application performance",
                lead: "Time each important task from the click to a usable screen, then record a few numbers from every layer: Core Web Vitals in the browser, response-time percentiles on the server, and query time in the database. Collect them from real users. No single metric describes a whole application.",
              }}
            />
            <h3 className={h3}>Core Web Vitals</h3>
            <p className={prose}>
              <X href="https://web.dev/articles/vitals">Core Web Vitals</X>{" "}
              are Google&rsquo;s three measures of page experience. To pass, a page must reach the good level at the 75th percentile of real page loads. In plain terms,
              at least three visits in four must be that good.
            </p>
            <Rows caption="Core Web Vitals, their good thresholds and common causes of poor results" head={["Metric", "What it measures", "Good", "Common causes of a poor result"]} rows={VITALS} minWidth="md:min-w-[780px]" />
            <p className={prose}>
              They have three blind spots that matter for applications:
            </p>
            <List
              items={[
                <><strong className={strong}>INP does not include waiting for data.</strong> It stops at the next screen update, and <X href="https://web.dev/articles/inp">leaves out network requests</X> that finish later. In our example, a spinner appears almost at once. INP can look good while the clerk waits 3.9 seconds.</>,
                <><strong className={strong}>Later screens are credited to the first one.</strong> Many applications change screens without loading a new page. The standard scores belong to the page first loaded, so a slow later screen can be hidden or blamed on the wrong one. Since version 151, Chrome can <X href="https://developer.chrome.com/docs/web-platform/soft-navigations">measure these changes separately</X>, but as of December 2026 Google&rsquo;s public data still labels those figures experimental.</>,
                <><strong className={strong}>Private screens have no page-level data.</strong> In Google&rsquo;s Chrome UX Report, a page needs to be <X href="https://developer.chrome.com/docs/crux/methodology">publicly discoverable</X> and popular enough to have its own figures. Screens behind a sign-in need measurement of your own.</>,
              ]}
            />
            <p className={prose}>
              Our <A href="/resources/best-practices/web-performance-core-web-vitals">Core Web Vitals guide</A> covers improving
              the three scores on public pages.
            </p>

            <h3 className={h3}>Additional frontend metrics</h3>
            <More label="Open the frontend metrics table">
              <Rows caption="Additional frontend performance metrics" head={["Metric", "What it tells you", "How it can mislead"]} rows={FRONTEND_METRICS} minWidth="md:min-w-[640px]" />
            </More>
            <p className={prose}>
              Time to First Byte (TTFB) is the wait before the first part of the reply arrives. As a rough guide, Google suggests{" "}
              <X href="https://web.dev/articles/ttfb">0.8 seconds or less</X>. It is not a Core Web Vital, and a page can miss it and still feel fast.
            </p>

            <h3 className={h3}>Backend metrics, and why averages mislead</h3>
            <More label="Open the backend metrics table">
              <Rows caption="Backend performance metrics" head={["Metric", "What it tells you", "How it can mislead"]} rows={BACKEND_METRICS} minWidth="md:min-w-[640px]" />
            </More>
            <p className={prose}>
              Percentiles describe the spread. If p95 is two seconds, 95 requests in 100 finish within two seconds and five take
              longer. Suppose 90 requests take 0.2 seconds and ten take 4 seconds. The average is 0.58 seconds, a figure that
              describes nobody. The median (p50) is 0.2 and p95 is 4, which shows the problem at once.
            </p>
            <p className={prose}>
              Slow requests are also more common than they sound. If a screen makes ten independent calls and each has a 1 in 100
              chance of being slow, about one screen in ten will hit at least one. Google&rsquo;s engineers describe{" "}
              <X href="https://sre.google/sre-book/monitoring-distributed-systems/">the same effect</X>{" "}between services.
            </p>

            <h3 className={h3}>Infrastructure metrics</h3>
            <p className={prose}>
              Watch CPU, memory, disk, network latency, database connections and queue depth. The useful question is not
              &ldquo;how busy is it?&rdquo; but &ldquo;is anything waiting for it?&rdquo; A processor at 80% with no queue may be
              fine. A connection pool that is always full is not. Memory that climbs for days suggests a leak, and disk waits
              often appear once the data no longer fits in memory.
            </p>

            <h3 className={h3}>Business and workflow metrics</h3>
            <p className={prose}>
              Internal tools rarely have a public page to score, so measure the job. Decide exactly where the clock starts and
              stops, and then record it from real sessions. The browser&rsquo;s{" "}
              <X href="https://developer.mozilla.org/en-US/docs/Web/API/Performance_API/User_timing">User Timing</X> feature lets
              developers mark both points in code.
            </p>
            <Rows caption="Where to start and stop the clock for common workflows" head={["Task", "Start the clock", "Stop the clock"]} rows={WORKFLOWS} minWidth="md:min-w-[560px]" />
            <p className={prose}>
              Track completion as well as time. A form that fails quickly has an excellent response time.
            </p>

            <h3 className={h3}>How fast is fast enough?</h3>
            <p className={prose}>
              There is no official limit for a signed-in screen. Jakob Nielsen&rsquo;s long-standing{" "}
              <X href="https://www.nngroup.com/articles/response-times-3-important-limits/">response-time limits</X>{" "}
              are a useful starting point. About 0.1 seconds feels instant, about 1 second keeps a train of thought going, and
              after about 10 seconds attention is lost. Then set a target for each task:
            </p>
            <List
              ordered
              items={[
                "Ask how often each person does it. The more often, the shorter the wait should be: about a second or less for something done all day.",
                "Agree on a figure with the people who do the work, and write it as a percentile, such as \"95 of every 100 order searches are usable within 1 second, at the busiest hour\".",
                "Stop when you reach it.",
              ]}
            />
          </Section>

          {/* Find */}
          <Section id="find">
            <Header
              id="find-heading"
              copy={{
                kicker: "Diagnosis",
                title: "How to identify the actual performance bottleneck",
                lead: "Ask when it is slow, for whom and since when. Then time the same task in three places: the browser, the network request and the server. The differences show which layer holds the wait. Trace or profile that layer until you can name the cause with a number.",
              }}
            />
            <h3 className={h3}>First, three questions that narrow the search</h3>
            <List
              ordered
              items={[
                <><strong className={strong}>Is it slow when nobody else is using it?</strong> If so, the request probably does too much or waits on something slow, and more servers will not help. If it is slow only at busy times, requests are probably waiting for something they share, such as a database connection or a lock.</>,
                <><strong className={strong}>Is it slow for everyone?</strong> One slow customer suggests data volume or permissions. One slow region suggests distance. One slow device type suggests JavaScript.</>,
                <><strong className={strong}>When did it start?</strong> A sudden change suggests a release or a provider. A gradual one suggests growing data.</>,
              ]}
            />

            <h3 className={h3}>Then split the wait by subtraction</h3>
            <p className={prose}>
              You need three stopwatches: one in the browser around the whole task, one for the request in the network panel and
              one on the server. The gaps between them show who is responsible. In our example the user waited 3,900
              milliseconds, the request took 3,040 and the server reported 2,610.
            </p>
            <Rows
              caption="Splitting the example's 3,900 milliseconds by layer"
              head={["Layer", "How to work it out", "Example", "Result"]}
              rows={SUBTRACT.map((x) => [x.q, x.how, <span key="s" className="whitespace-nowrap font-mono text-[13px]">{x.sum}</span>, <strong key="r" className="whitespace-nowrap font-medium text-white/90">{x.result}</strong>])}
              minWidth="md:min-w-[660px]"
            />
            <p className={prose}>
              The five results always add up to the whole wait, because three of them are calculated by
              subtraction. Two of those deserve a second look. A large &ldquo;application code&rdquo; figure can hide time nobody recorded, such as waiting for a
              database connection. A large &ldquo;network&rdquo; figure at busy times can mean requests are queuing in front of the
              application. Record those waits separately before blaming either.
            </p>
            <p className={prose}>
              The server can send its own timings with each reply in the{" "}
              <X href="https://developer.mozilla.org/en-US/docs/Web/API/Performance_API/Server_timing">Server-Timing</X>{" "}
              header, so they appear in the browser&rsquo;s network panel. Show that detail only to staff.
            </p>
            <p className={prose}>
              One caution: subtraction works when steps happen one after another. If the server runs three queries at the same
              time, adding their durations counts the same moment three times. Use a trace, which shows them on one timeline, and
              measure from the first start to the last finish.
            </p>

            <h3 className={h3}>How to troubleshoot a slow web application in 8 steps</h3>
            <ol className="mt-6 grid gap-3 md:grid-cols-2">
              {STEPS.map((x, i) => (
                <li key={x.step} className={`${s.cardBase} flex gap-4 p-5`}>
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-medium text-white/90">{x.step}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">{x.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h3 className={h3}>From symptom to likely cause</h3>
            <p className={prose}>These are places to look, not verdicts. The same symptom can have several causes.</p>
            <Rows
              caption="Performance symptoms, where to investigate and the first check to make"
              head={["Symptom", "Where to investigate", "First check"]}
              rows={SYMPTOMS.map((x) => [x.symptom, x.look, x.check])}
              minWidth="md:min-w-[780px]"
            />

            <h3 className={h3}>What to try in each layer, and how to check it</h3>
            <Rows caption="The nine layers of a web application: signs of trouble, fixes to try and how to verify them" head={["Layer", "Signs", "Fixes to try", "How to verify"]} rows={LAYERS} minWidth="md:min-w-[780px]" />
          </Section>

          {/* Prioritize */}
          <Section id="prioritize">
            <Header
              id="prioritize-heading"
              copy={{
                kicker: "Priorities",
                title: "What should you fix first?",
                lead: "Fix whatever can remove the most waiting for the most people, for reasonable effort. Before building anything, work out the ceiling: a fix can never save more time than the steps it touches take today. That one check removes many popular ideas from the list.",
              }}
            />
            <p className={prose}>Put every proposed fix through the same five questions, in this order:</p>
            <List
              ordered
              items={[
                <><strong className={strong}>Evidence.</strong> Did you measure the cause, or only suspect it? A suspicion earns a measurement, not a fix.</>,
                <><strong className={strong}>Ceiling.</strong> How long do the affected steps take now?</>,
                <><strong className={strong}>Reach.</strong> How many times a day does this happen, and to whom? Half a second on a screen opened 5,000 times a day outweighs ten seconds on a monthly report.</>,
                <><strong className={strong}>Importance.</strong> Does it block money, safety or a deadline? This can move a rare task up the list.</>,
                <><strong className={strong}>Effort and risk.</strong> Between similar fixes, take the one that is easier to undo.</>,
              ]}
            />
            <p className={prose}>Applied to the order list, the ranking is not what most teams would guess:</p>
            <Rows
              caption="Candidate fixes for the example request, ranked by the most each could save"
              head={["Possible fix", "Steps it affects", "Most it can save", "Decision"]}
              rows={CEILINGS.map((x) => [x.fix, x.time, x.save, x.verdict])}
              minWidth="md:min-w-[740px]"
            />
            <p className={prose}>
              The query was the slowest single step, but sending fewer rows could save even more, because it shrinks four steps at once. Drawing 2,000 orders when a
              clerk reads the first screenful caused all four. When several steps are slow together, look for one decision behind them.
            </p>
            <h3 className={h3}>Then prove it, one fix at a time</h3>
            <p className={prose}>
              Suppose the team had agreed on a target of one second. This is what measuring after each change might look like. The
              figures are invented, like the rest of the example.
            </p>
            <Figures
              caption="The example request in milliseconds, measured again after each fix (invented figures)"
              head={["Step", "Before", "50 per page", "+ index", "+ credit check moved"]}
              rows={RETEST.map((row, i) =>
                i === RETEST.length - 1
                  ? row.map((c, j) => <strong key={j} className="font-medium text-white">{c}</strong>)
                  : row,
              )}
              minWidth="min-w-[520px]"
            />
            <List
              items={[
                <><strong className={strong}>Paging saved 1,450 milliseconds, not the full 1,670.</strong> Fifty rows still have to be looked up, sent and drawn. A ceiling is a limit, not a forecast.</>,
                <><strong className={strong}>The index came within 10 milliseconds of the target.</strong> Fetching the customers in one query would also have reached it, with little to spare. The team moved the credit check instead, because an outside service can slow down on any day and push the list over the target again.</>,
                <><strong className={strong}>The credit check did not disappear.</strong> Those 600 milliseconds now fall on whoever opens an order. That is a fair trade only if most orders are never opened, and the order should appear without waiting for it.</>,
                <><strong className={strong}>One check remains.</strong> The list is now quick on a quiet system. The target is met only when p95 at the busiest hour is under a second too.</>,
              ]}
            />
            <InlineCta
              text={
                <>
                  Know that it is slow, but not why? Our{" "}
                  <A href={PERFORMANCE_PATH}>application performance optimization service</A> starts with a measured baseline and a
                  ranked list of causes.
                </>
              }
              label="Discuss a slow application"
              href="/contact"
            />
          </Section>

          {/* Frontend */}
          <Section id="frontend">
            <Header
              id="frontend-heading"
              copy={{
                kicker: "Browser",
                title: "Frontend performance optimization",
                lead: "Frontend optimization reduces what the browser downloads, runs and draws. Record the slow screen first, then use the techniques below that match what the recording shows. Few applications need them all. None of them shortens the time the server takes to answer.",
              }}
            />
            <Rows
              caption="Frontend optimization techniques, when each is useful and how to apply it"
              head={["Technique", "Use it when", "How, and what to watch"]}
              rows={FRONTEND_FIXES.map((x) => [x.t, x.when, x.how])}
              minWidth="md:min-w-[780px]"
            />
            <p className={prose}>
              Download size and running time are separate costs. A 200 KB image is decoded and shown. A 200 KB script must also
              be read, compiled and run, often on the thread that handles clicks. On an inexpensive phone, that second cost can be
              the larger one. This is why compressing a bundle can leave a page just as unresponsive as before.
            </p>
            <p className={prose}>
              For applications, <strong className={strong}>long tables and forms</strong> deserve attention first. Draw only the
              rows in view, wait for a pause in typing before searching, and cancel the previous search when a new one starts.
              Show that something is happening right away. Feedback does not shorten the wait, but it stops people from clicking twice.
            </p>
            <p className={prose}>
              If the interface is the bottleneck,{" "}
              <A href={FRONTEND_PATH}>frontend development</A> work such as splitting bundles and rebuilding heavy components can
              be done one screen at a time.
            </p>
          </Section>

          {/* Backend */}
          <Section id="backend">
            <Header
              id="backend-heading"
              copy={{
                kicker: "Server",
                title: "Backend performance optimization",
                lead: "Do only what the user is waiting for, do it once, and put a limit on everything that could wait forever. The usual causes of a slow backend are work that could happen later, calls that run one after another, and an outside service with no time limit.",
              }}
            />
            <List
              items={[
                <><strong className={strong}>Run independent calls together.</strong> Three calls of 200 milliseconds take 600 in sequence and about 200 side by side. If one needs another&rsquo;s result, they must stay in order.</>,
                <><strong className={strong}>Move work out of the request.</strong> When someone approves an order, save it and reply. Send the email, build the PDF and update accounting in a <A href="/resources/software-engineering/background-jobs-queues">background job</A>. Show its status, because a job that fails silently is worse than a slow page.</>,
                <><strong className={strong}>Set timeouts on every outside call.</strong> Without one, a provider&rsquo;s bad morning holds your requests open until you have none left for anyone else.</>,
                <><strong className={strong}>Give shared resources limits.</strong> <A href="/resources/software-engineering/rate-limiting-throttling">Rate limits</A> and a cap on simultaneous exports stop one user&rsquo;s script from slowing everybody.</>,
                <><strong className={strong}>Do not block a shared thread.</strong> In Node.js, for example, a heavy calculation in one request delays every other request on that process.</>,
              ]}
            />

            <h3 className={h3}>Why a slow query can slow down everything</h3>
            <p className={prose}>
              Applications share a limited set of open database connections, called a pool. The average number in use equals the requests per second
              multiplied by how long each one holds a connection. At 40 requests per second and 0.1 seconds, that is 4
              connections. Now suppose half the requests use a query that slows to 2 seconds. The average hold time becomes
              1.05 seconds, and the same traffic needs about 42. With a pool of 20, the line keeps growing until requests time out,
              including those for screens that never touch that query.
            </p>
            <p className={prose}>
              A larger pool looks like the obvious answer, but it often moves the queue into the database, where too many active
              queries compete for the same processors. The authors of the HikariCP connection pool argue for{" "}
              <X href="https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing">small pools, tested under load</X>. Shortening
              the time each connection is held is usually the better fix. Never hold one while waiting for an outside service.
            </p>
            <h3 className={h3}>When one customer slows down the others</h3>
            <p className={prose}>
              In software that serves many customers from one database, a single heavy customer can use up the connections,
              processor time or disk that everyone shares. This is the{" "}
              <X href="https://learn.microsoft.com/en-us/azure/architecture/antipatterns/noisy-neighbor/noisy-neighbor">noisy neighbor problem</X>.
              The clue is a request that is quick at some times and slow at others, for a customer who changed nothing. Record the
              customer&rsquo;s ID with every request and query, so you can see who used what. Then limit each customer, move heavy
              reports to quiet hours, or give the largest their own database. Our guide to{" "}
              <A href="/blogs/how-to-build-multi-tenant-saas-application">building a multi-tenant SaaS application</A>{" "}
              compares shared and separate databases.
            </p>
            <p className={prose}>
              If your endpoints time out at busy hours, <A href={BACKEND_PATH}>backend development</A>{" "}
              covers the queries, background jobs and limits described here.
            </p>
          </Section>

          {/* Database */}
          <Section id="database">
            <Header
              id="database-heading"
              copy={{
                kicker: "Data",
                title: "Database performance optimization",
                lead: "Rank queries by the total time they use, read the plan of the most expensive one, and make the change the plan supports. Usually that means reading fewer rows: a suitable index, smaller pages, or one query in place of hundreds. Then check that saving data has not become slower.",
              }}
            />
            <h3 className={h3}>Step 1: Rank queries by total time</h3>
            <p className={prose}>
              The slowest query is not always the most expensive one. A report that takes 20 seconds once a day costs 20 seconds.
              A 5-millisecond query that runs two million times a day costs almost three hours of database time. In PostgreSQL, the{" "}
              <X href="https://www.postgresql.org/docs/current/pgstatstatements.html">pg_stat_statements</X> module records how often
              each statement ran and its total and average time. Other databases have equivalents.
            </p>
            <p className={prose}>
              A short query with an enormous number of calls often points to an <strong className={strong}>N+1 problem</strong>:
              one query fetches a list, then the code runs another for each row. Our order list does this for 200 customers. Fetching those
              customers in a single query, or joining them to the orders, replaces 200 trips with one. Libraries that map
              tables to objects can create this pattern without anyone writing a loop.
            </p>

            <h3 className={h3}>Step 2: Read the plan</h3>
            <p className={prose}>
              A query plan shows how the database finds the rows. Suppose we have already limited the list to 50 orders:
            </p>
            <CodeBlock title="Query plan before the index (invented figures)" code={PLAN} />
            <p className={prose}>
              Read it from the inside out. The database read all five million rows, threw away 4,998,000 of them, sorted the rest
              and returned 50. That is why adding <code className="text-cyan-100/90">LIMIT 50</code> alone did not make the query
              faster: it still had to look at everything to know which orders were newest. A large gap between rows read and rows returned is one
              of the clearest signs of a missing index.
            </p>
            <p className={prose}>
              Two warnings. <X href="https://www.postgresql.org/docs/current/using-explain.html">EXPLAIN ANALYZE</X> really runs the
              statement, so take care with anything that changes data. And a plan from a small test table says little about
              a large one, because the database may choose differently.
            </p>

            <h3 className={h3}>Step 3: Make the change the plan supports</h3>
            <CodeBlock title="An index that matches the query, and paging that stays fast" code={INDEX_SQL} />
            <p className={prose}>
              This index stores orders by status, newest first, so the database can read the first 50 entries and stop. The
              column order matters. An index that starts with the date would also have to pass over closed orders to find open ones.
              When one status is as rare as this, a <strong className={strong}>partial index</strong>{" "}
              that contains only open orders is smaller still and is worth comparing.
            </p>
            <p className={prose}>
              Paging by position (&ldquo;skip 10,000, show 50&rdquo;) gets slower the deeper someone goes, because the{" "}
              <X href="https://www.postgresql.org/docs/current/queries-limit.html">skipped rows must still be computed</X>. Continuing
              from the last row avoids that, at the price of losing &ldquo;jump to page 200&rdquo;. Few people miss it if search
              is good.
            </p>

            <h3 className={h3}>Why not index everything?</h3>
            <p className={prose}>
              Because every index must be updated when data changes. PostgreSQL&rsquo;s documentation notes this{" "}
              <X href="https://www.postgresql.org/docs/current/indexes-intro.html">overhead</X> and advises removing indexes that are
              seldom used. Check write speed after adding one. On a busy PostgreSQL table, a{" "}
              <X href="https://www.postgresql.org/docs/current/sql-createindex.html">standard build blocks writes</X> until it
              finishes, which is why the example uses <code className="text-cyan-100/90">CONCURRENTLY</code>. That takes longer, cannot run
              inside a transaction (which some migration tools use by default), and leaves an invalid index to remove if it fails.
            </p>

            <h3 className={h3}>When the query is fine but the database is not</h3>
            <List
              items={[
                <><strong className={strong}>Waiting for locks.</strong> Two processes change the same rows, and one waits. Keep transactions short, and never call another service inside one.</>,
                <><strong className={strong}>Reports competing with daily work.</strong> Totals over millions of rows can crowd out everyone else. Prepare summaries in advance, or run reports on a read replica. A replica can be slightly behind, so tell people how fresh the figures are.</>,
                <><strong className={strong}>Fetching too much.</strong> Select the columns you use. One forgotten text or file column can make up most of the data read.</>,
                <><strong className={strong}>Many small writes.</strong> Saving 10,000 imported rows one at a time makes 10,000 round trips. Save them in batches.</>,
              ]}
            />
          </Section>

          {/* Network */}
          <Section id="network">
            <Header
              id="network-heading"
              copy={{
                kicker: "Between browser and server",
                title: "How to reduce API response time and network delay",
                lead: "Make fewer trips and carry less on each. Combine calls that depend on each other, return only the rows and fields the screen shows, and compress text. Then trace what remains, because a slow endpoint is usually waiting for a query or another service.",
              }}
            />
            <p className={prose}>
              Distance sets a minimum. If a round trip takes 150 milliseconds and a screen makes four calls, each waiting for the
              one before, 600 milliseconds pass before anyone does any work. Faster code cannot remove that. Fewer dependent calls can.
            </p>
            <List
              items={[
                <><strong className={strong}>Break the chain.</strong> If the page fetches the user, then the account, then the orders, let the server answer all three in one reply, or start the independent ones together.</>,
                <><strong className={strong}>Combine with care.</strong> One request for a whole dashboard is only as fast as its slowest panel. Load the main figures first and the slow panel separately.</>,
                <><strong className={strong}>Send what the screen shows.</strong> Return 50 rows with the eight fields in the table, not 2,000 rows with sixty. The server also spends time and memory building every field it sends.</>,
                <><strong className={strong}>Compress text and use HTTP/2 or HTTP/3.</strong> JSON, HTML, CSS and JavaScript shrink well with gzip or Brotli. Newer protocols carry many requests over one connection, but they cannot help calls that must wait for each other.</>,
                <><strong className={strong}>Let the browser check for changes.</strong> With an ETag, the server can answer &ldquo;not modified&rdquo; and send no body. That saves the download, though the server still has to work out the answer.</>,
                <><strong className={strong}>Keep the application near its database.</strong> A server moved closer to users but far from its data makes every query slower.</>,
              ]}
            />
            <h3 className={h3}>Timeouts and retries</h3>
            <p className={prose}>
              A retry hides a brief failure. During an overload it does the opposite, since each failed request returns as two or
              three more. Amazon&rsquo;s engineers recommend{" "}
              <X href="https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter">
                spacing retries out and adding randomness
              </X>
              . Google&rsquo;s describe how{" "}
              <X href="https://sre.google/sre-book/addressing-cascading-failures/">retries alone can keep a system down</X>. Retry
              only what is safe to repeat, stop after a few attempts, and respect the wait time a provider gives you with a
              rate-limit reply.
            </p>
          </Section>

          {/* Caching */}
          <Section id="caching">
            <Header
              id="caching-heading"
              copy={{
                kicker: "Reuse",
                title: "Caching strategies for web applications",
                lead: "A cache keeps a finished answer so the work is not repeated. It suits answers that are costly, requested often and allowed to be slightly old. It is not a repair for a query that should have been fast.",
              }}
            />
            <Rows caption="Types of cache, what each is good for and what can go wrong" head={["Cache", "Good for", "How it stays fresh", "What goes wrong"]} rows={CACHES} minWidth="md:min-w-[780px]" />

            <h3 className={h3}>Decide how old an answer may be</h3>
            <p className={prose}>
              This is a business decision. A product description can be an hour old. A sales chart can be ten minutes old if it says so. Stock at
              the moment of sale, account balances and permissions should come from the source. A cached price that is wrong for an hour can
              cost more than the slow page did.
            </p>
            <h3 className={h3}>Keep one customer&rsquo;s data away from another</h3>
            <p className={prose}>
              A cache key must contain everything that changes the answer. If the key is <code className="text-cyan-100/90">orders:open</code>,
              the first customer&rsquo;s orders are shown to the second. It should include the company, the role or permissions, the filters and
              the language. For browser and CDN caching, mark personal replies{" "}
              <X href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching">private</X>, or{" "}
              <code className="text-cyan-100/90">no-store</code> if nothing should be kept. Do not assume that a sign-in cookie
              makes a reply private. Our guide to{" "}
              <A href="/blogs/how-to-build-multi-tenant-saas-application#security">keeping customers&rsquo; data apart</A> goes deeper.
            </p>
            <h3 className={h3}>Plan for the moment it is empty</h3>
            <p className={prose}>
              When a popular entry expires, hundreds of requests may rebuild it at once and overload the database. This is a{" "}
              <strong className={strong}>cache stampede</strong>. Let one request rebuild while the others wait or receive the old
              copy, and vary expiry times so entries do not all end together. Then test the application with the cache empty. If it
              cannot survive that, the cache has become something you cannot safely restart.
            </p>
          </Section>

          {/* Scaling */}
          <Section id="scaling">
            <Header
              id="scaling-heading"
              copy={{
                kicker: "Capacity",
                title: "Infrastructure and web application scalability",
                lead: "Optimization makes one request faster. Scaling lets more requests run at once. Remove the waste first, then add the resource that runs out at your expected peak. Adding servers to a system with one slow query only gives you more servers waiting for the same query.",
              }}
            />
            <List
              items={[
                <><strong className={strong}>Vertical scaling</strong> means a larger machine. It needs little or no code change and often suits databases, but it has an upper limit and may need a restart.</>,
                <><strong className={strong}>Horizontal scaling</strong> means more machines behind a load balancer. It works when any server can handle any request, so sessions and uploaded files must live somewhere shared.</>,
                <><strong className={strong}>Autoscaling</strong> follows demand, with a delay. New servers need time to start, so keep some room for sudden peaks. Set a maximum, and check that the database can take the extra connections.</>,
                <><strong className={strong}>Container limits</strong> need tuning. Kubernetes <X href="https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/">slows a container that reaches its CPU limit</X> and can stop one that exceeds its memory limit. The first looks like slow code.</>,
                <><strong className={strong}>Workers and queues</strong> scale separately from the website. Give urgent jobs their own queue, so a large export does not delay password emails.</>,
                <><strong className={strong}>A CDN</strong> brings files, and pages that are the same for everyone, closer to users. It does not make your backend think faster.</>,
              ]}
            />
            <p className={prose}>
              Databases are the hardest part to scale. Read replicas help with reading, not with writing, and splitting data
              across databases is a large, lasting commitment. If
              growth keeps exposing the same limits, a{" "}
              <A href={ARCHITECTURE_PATH}>software architecture review</A> can show whether the structure or the configuration is
              holding you back.
            </p>
          </Section>

          {/* Testing */}
          <Section id="testing">
            <Header
              id="testing-heading"
              copy={{
                kicker: "Proof",
                title: "Performance testing: how to verify improvements",
                lead: "Write down the question and a pass or fail number, choose the test that answers it, and run it the same way before and after the change. Use a realistic amount of data and a realistic mix of actions, or the test can pass while production stays slow.",
              }}
            />
            <Rows caption="Types of performance test, the question each answers and when to use it" head={["Test", "The question it answers", "When to run it"]} rows={TESTS} minWidth="md:min-w-[660px]" />
            <p className={prose}>
              Names vary. The first four are close to the definitions in the{" "}
              <X href="https://grafana.com/docs/k6/latest/testing-guides/test-types/">k6 documentation</X>.
            </p>
            <h3 className={h3}>How a test can give a false pass</h3>
            <p className={prose}>
              <strong className={strong}>Too little data.</strong> With 5,000 orders instead of five million, our slow query
              finishes almost instantly. <strong className={strong}>Too much repetition.</strong> If every simulated user opens
              the same order, you have tested the cache. <strong className={strong}>Polite traffic.</strong> Many tools use a fixed number of
              simulated users who wait for each reply before sending the next request. When the system slows down, they send
              less, just when real customers would keep arriving. A test that{" "}
              <X href="https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/">starts requests at a set rate</X>{" "}
              avoids this.
            </p>
            <h3 className={h3}>Set a performance budget</h3>
            <p className={prose}>
              A <X href="https://web.dev/articles/performance-budgets-101">performance budget</X>{" "}
              is a set of limits on the figures that affect speed. Checked in every build, it stops a slow change before release.
              Most budgets cover only page weight. An application needs server limits too. For the order list, one might look like
              this:
            </p>
            <Rows caption="Example performance budget for the order list (invented limits)" head={["What is limited", "Example limit (invented)", "What it catches"]} rows={BUDGET} minWidth="md:min-w-[620px]" />
            <p className={prose}>
              Take your own limits from today&rsquo;s measurements, and tighten them as you improve. Counting queries is
              especially useful, because the count does not change with the speed of the test machine. When a change breaks a
              limit, make it lighter, remove something else, or raise the limit on purpose and record why.
            </p>
            <h3 className={h3}>Performance testing checklist</h3>
            <ul className="mt-6 grid max-w-4xl gap-x-8 gap-y-3 text-base leading-relaxed text-white/65 md:grid-cols-2">
              {CHECKLIST.map((x) => (
                <li key={x} className="flex gap-3">
                  <span aria-hidden="true" className="mt-1.5 h-4 w-4 shrink-0 rounded border border-cyan-300/50" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <p className={prose}>
              Test only systems you own or have permission to test, and warn your hosting provider if its rules require it. Our guide to{" "}
              <A href="/resources/qa-testing/performance-testing-jmeter-k6">performance testing with JMeter and k6</A> compares the
              two tools.
            </p>
          </Section>

          {/* Monitoring */}
          <Section id="monitoring">
            <Header
              id="monitoring-heading"
              copy={{
                kicker: "After release",
                title: "Application performance monitoring and observability",
                lead: "Testing shows how the system behaves in conditions you chose. Monitoring shows what is happening to real people now. Record how long important tasks take for real users, trace the slow requests, and alert on delays people can feel rather than on a busy processor.",
              }}
            />
            <p className={prose}>
              A lab score and users&rsquo; experience{" "}
              <X href="https://web.dev/articles/lab-and-field-data-differences">often disagree</X>, because a lab test uses one
              device and one connection. Use data from real users to decide what matters, and lab tests to find out why.
            </p>
            <List
              items={[
                <><strong className={strong}>Real user monitoring (RUM)</strong> collects timings from people&rsquo;s own browsers. Leave personal information out of what you collect.</>,
                <><strong className={strong}>Synthetic monitoring</strong> runs a scripted visit every few minutes. It notices a broken sign-in at 3 a.m., when no real user would.</>,
                <><strong className={strong}>Application performance monitoring (APM)</strong> watches the server: endpoints, queries, errors and outside calls.</>,
              ]}
            />
            <h3 className={h3}>How metrics, traces and logs work together</h3>
            <Rows caption="What metrics, traces and logs each answer, with an example" head={["Signal", "Question", "Example"]} rows={SIGNALS} minWidth="md:min-w-[560px]" />
            <p className={prose}>
              They are most useful when connected. A <X href="https://opentelemetry.io/docs/concepts/signals/traces/">trace</X>{" "}
              records the path of one request as a set of timed steps. Give each request an ID, and write that ID in every log
              line, so you can move from the slow chart to the slow request to the exact message.
            </p>
            <h3 className={h3}>Which tool for which question?</h3>
            <Rows caption="Performance tools, their best use and their limits" head={["Tool", "Use it for", "Its limit"]} rows={TOOLS.map((x) => [x.t, x.use, x.limit])} minWidth="md:min-w-[660px]" />
            <p className={prose}>
              A Lighthouse score is not the goal, and its{" "}
              <X href="https://developer.chrome.com/docs/lighthouse/performance/performance-scoring">documentation</X>{" "}
              explains that scores can vary for reasons that have nothing to do with your code.
            </p>
            <h3 className={h3}>Alerts and regressions</h3>
            <p className={prose}>
              Alert on what users feel, such as &ldquo;p95 for saving an order has been above two seconds for ten minutes&rdquo;.
              High CPU alone is a reason to look, not to wake someone. Mark each release on the same charts, so a slowdown can be
              matched to the change that caused it. Our guide to{" "}
              <A href="/resources/cloud-devops/monitoring-observability-stack">monitoring and observability</A> goes further into
              setting this up.
            </p>
          </Section>

          {/* Mistakes */}
          <Section id="mistakes">
            <Header
              id="mistakes-heading"
              copy={{
                kicker: "Avoid",
                title: "Common web application performance mistakes",
                lead: "Nearly all of them come from acting before measuring, or from measuring something users do not feel. If your team recognizes two or three of these, correct them before starting any new optimization work. They decide whether the rest of the effort pays off.",
              }}
            />
            <Rows caption="Common performance mistakes, their consequences and how to prevent them" head={["Mistake", "What happens", "What to do instead"]} rows={MISTAKES.map((x) => [x.m, x.c, x.p])} minWidth="md:min-w-[740px]" />
          </Section>

          {/* Roadmap */}
          <Section id="roadmap">
            <Header
              id="roadmap-heading"
              copy={{
                kicker: "Plan",
                title: "A practical web application performance optimization roadmap",
                lead: "Phases 1, 2 and 8 to 10 apply to everyone. Do phases 3 to 7 in the order your measurements suggest, and skip any that they do not support.",
              }}
            />
            <ol className="mt-10 grid items-start gap-3 md:grid-cols-2">
              {ROADMAP.map((x, i) => (
                <li key={x.phase} className={`${s.cardBase} p-5`}>
                  <p className="font-mono text-xs text-cyan-200">Phase {i + 1}</p>
                  <h3 className="mt-1 font-medium text-white/90">{x.phase}</h3>
                  <Facts items={[["Do", x.act], ["Result", x.out]]} />
                </li>
              ))}
            </ol>
          </Section>

          {/* Decide */}
          <Section id="decide">
            <Header
              id="decide-heading"
              copy={{
                kicker: "Decision",
                title: "Should you optimize, refactor or rebuild a slow web application?",
                lead: "Optimize when you can name the cause. Refactor when the same cause keeps coming back. Rebuild only when a test shows the design cannot do what the business needs.",
              }}
            />
            <Rows caption="Optimizing, refactoring and rebuilding a slow application compared" head={["", "Optimize", "Refactor", "Rebuild"]} rows={DECIDE} minWidth="md:min-w-[780px]" />
            <p className={prose}>
              A rebuild is a poor first answer to slowness. It delivers last and can carry the cause into the new system. A
              missing index and a 2,000-row screen would be just as slow in a new framework.
            </p>
            <p className={prose}>
              Sometimes it is justified: the platform is no longer supported, or every fix breaks something else, and a trial shows that
              refactoring would cost more. Even then, replacing one part at a time is usually safer. Our guide to{" "}
              <A href="/blogs/how-to-modernize-legacy-systems">modernizing legacy systems</A> covers how. If speed is only one of
              several signs of decay, read about <A href="/blogs/technical-debt-why-startups-should-care">technical debt</A> as well.
            </p>
          </Section>

          {/* Help */}
          <Section id="help">
            <Header
              id="help-heading"
              copy={{
                kicker: "Outside help",
                title: "When should you work with a web application development team?",
                lead: "When the cause crosses several layers, when nobody can spare the time to trace it, or when the same slowdown has returned after two or three fixes. Try the subtraction exercise yourself first. Even a partial answer makes outside work more focused.",
              }}
            />
            <List
              items={[
                <>The time is in the browser: <A href={FRONTEND_PATH}>frontend engineers</A> can reduce bundles, rendering and layout shifts.</>,
                <>The time is on the server or in queries: <A href={BACKEND_PATH}>backend developers</A> can tune the database, background work and integrations.</>,
                <>It crosses both: a <A href={FULLSTACK_PATH}>full-stack team</A> can change the query, the API and the screen together, as our order list needed.</>,
                <>The design itself is in question: ask for an architecture review before paying for a rebuild.</>,
                <>The application is new, or outgrowing its first version: build targets and load tests into the <A href={WEBAPP_PATH}>web application development</A> work from the start.</>,
              ]}
            />
            <p className={prose}>
              Be careful with anyone who promises a percentage before looking at your system. A useful proposal names the
              tasks, the current figures and how the result will be checked.
            </p>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Web application performance FAQs" }} />
            <div className="mt-10 max-w-3xl divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/5">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          {/* Next steps */}
          <Section id="next">
            <Header
              id="next-heading"
              copy={{
                kicker: "Next steps",
                title: "Start with the screen people complain about",
                lead: "Time it from the click to a usable result, on an ordinary device with a real customer's amount of data. Write down how much of that was the server. Those two numbers will tell you more than any score.",
              }}
            />
            <p className={prose}>
              If you would like help, tell us which task is slow, when it happens and roughly how many people use it. We will say
              if a small fix is enough.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={s.ctaPrimary}>
                Discuss your application
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </Link>
              <Link href={WEBAPP_PATH} className={s.ctaSecondary}>
                Explore web application development
              </Link>
            </div>
            <p className="mt-4 text-sm text-white/55">We aim to reply within {REPLY_TIME_HOURS} hours.</p>
            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related articles and guides" items={RELATED_READING} />
              <LinkList title="Related services" items={RELATED_SERVICES} />
            </div>
          </Section>
        </article>
      </div>
    </main>
  );
}
