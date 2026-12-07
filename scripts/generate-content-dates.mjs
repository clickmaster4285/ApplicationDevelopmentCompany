#!/usr/bin/env node
/**
 * Writes lib/content-dates.json: for every page in content/*.ts, the date its
 * entry was last changed in git (`git blame -w`, committed lines only).
 *
 * Used for the visible "Last updated" line on resource articles and for
 * Article `dateModified` in structured data. Re-run after editing content:
 *
 *   node scripts/generate-content-dates.mjs
 */
import { execFileSync } from "node:child_process";
import { readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = path.join(root, "content");
const URL_LINE = /^\s*url:\s*"([^"]+)"/;

function blameDates(file) {
  const out = execFileSync("git", ["blame", "-w", "--line-porcelain", "HEAD", "--", file], {
    cwd: root,
    maxBuffer: 1 << 30,
    encoding: "utf8",
  });
  const lines = [];
  let time = 0;
  for (const row of out.split("\n")) {
    if (row.startsWith("author-time ")) time = Number(row.slice(12));
    else if (row.startsWith("\t")) lines.push({ time, text: row.slice(1) });
  }
  return lines;
}

const dates = {};
for (const name of readdirSync(contentDir).filter((f) => f.endsWith(".ts"))) {
  const lines = blameDates(`content/${name}`);
  // Each page starts at its `url:` line; the entry runs until the next one.
  const starts = lines.flatMap((l, i) => (URL_LINE.test(l.text) ? [i] : []));
  starts.forEach((start, n) => {
    const end = starts[n + 1] ?? lines.length;
    // Include the few lines above `url:` (the opening brace of the entry).
    const from = Math.max(0, start - 2);
    const latest = Math.max(...lines.slice(from, end).map((l) => l.time));
    const url = `/${lines[start].text.match(URL_LINE)[1].replace(/^\/+|\/+$/g, "")}`;
    dates[url] = new Date(latest * 1000).toISOString().slice(0, 10);
  });
}

const sorted = Object.fromEntries(Object.entries(dates).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(path.join(root, "lib", "content-dates.json"), `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`Wrote ${Object.keys(sorted).length} page dates to lib/content-dates.json`);
