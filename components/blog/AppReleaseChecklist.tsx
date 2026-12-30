"use client";

// Interactive release checklist for the "how to publish an app" article.
// Everything is selected at first, so the full checklist is in the HTML for
// search engines and for visitors without JavaScript. The controls only hide
// tasks that do not apply. Checkmarks live in this browser tab and are not saved.
// Every task must match a rule sourced in PublishAppArticle.tsx.
import { useState } from "react";

type Store = "apple" | "google";
type Feature = "accounts" | "social" | "purchases" | "ugc" | "ipad";
type Account = "company" | "personal";
type Task = { id: string; text: string; stores: Store[]; feature?: Feature; account?: Account };

const BOTH: Store[] = ["apple", "google"];

const FEATURES: { id: Feature; label: string }[] = [
  { id: "accounts", label: "User accounts" },
  { id: "social", label: "Google or social login" },
  { id: "purchases", label: "Digital purchases or subscriptions" },
  { id: "ugc", label: "Content posted by users" },
  { id: "ipad", label: "iPad support" },
];

const STAGES: { title: string; tasks: Task[] }[] = [
  {
    title: "Start early",
    tasks: [
      { id: "duns", text: "Look up or request the company’s free D-U-N-S number.", stores: BOTH, account: "company" },
      { id: "acc-a", text: "Enroll in the Apple Developer Program under the exact legal name.", stores: ["apple"] },
      { id: "acc-g", text: "Open the Google Play Console account and finish identity verification.", stores: ["google"] },
      { id: "testers", text: "Recruit at least 12 Android testers, plus a few spare, for a 14-day closed test.", stores: ["google"], account: "personal" },
      { id: "device", text: "Confirm access to a real Android phone in the Play Console app.", stores: ["google"], account: "personal" },
      { id: "id", text: "Choose the permanent app ID, and write down who holds the logins and signing keys.", stores: BOTH },
      { id: "pay", text: "Set up the seller, tax and bank details for paid content.", stores: BOTH, feature: "purchases" },
    ],
  },
  {
    title: "Finish the app",
    tasks: [
      { id: "del-in", text: "Let people delete their account from inside the app.", stores: BOTH, feature: "accounts" },
      { id: "del-web", text: "Publish a web page where people can ask for account deletion.", stores: ["google"], feature: "accounts" },
      { id: "login", text: "Offer a private login option that meets Apple’s rule 4.8, such as Sign in with Apple.", stores: ["apple"], feature: "social" },
      { id: "restore", text: "Test a purchase, a cancellation and restoring a purchase on a new phone.", stores: BOTH, feature: "purchases" },
      { id: "ugc", text: "Add a content filter, a report button, a way to block users, and a published contact address.", stores: BOTH, feature: "ugc" },
      { id: "sdk-a", text: "Build with Xcode 26 or later.", stores: ["apple"] },
      { id: "sdk-g", text: "Target Android 16 (API level 36) and build an Android App Bundle.", stores: ["google"] },
      { id: "clean", text: "Remove placeholder text, dead links and test data. Then try the release build on real phones.", stores: BOTH },
    ],
  },
  {
    title: "Fill in the store pages",
    tasks: [
      { id: "privacy", text: "Put a privacy policy on a public web page and link to it inside the app.", stores: BOTH },
      { id: "labels", text: "Complete Apple’s App Privacy answers, including data collected by third-party code.", stores: ["apple"] },
      { id: "safety", text: "Complete Google’s Data safety form, even if the app collects nothing.", stores: ["google"] },
      { id: "age", text: "Answer the age or content rating questions.", stores: BOTH },
      { id: "shots-a", text: "Add iPhone screenshots that show the app in use.", stores: ["apple"] },
      { id: "shots-ipad", text: "Add screenshots for the 13-inch iPad.", stores: ["apple"], feature: "ipad" },
      { id: "shots-g", text: "Add a 512 × 512 icon, a 1024 × 500 feature graphic and at least two phone screenshots.", stores: ["google"] },
      { id: "trader", text: "Declare whether you are a trader if the app will be available in the European Union.", stores: BOTH },
    ],
  },
  {
    title: "Submit and release",
    tasks: [
      { id: "demo", text: "Give reviewers a working demo login that does not expire.", stores: BOTH, feature: "accounts" },
      { id: "notes", text: "Write review notes: what the app does, how to reach the main feature, who to contact.", stores: BOTH },
      { id: "server", text: "Keep the server running for as long as the review lasts.", stores: BOTH },
      { id: "manual", text: "Choose manual release (Apple).", stores: ["apple"] },
      { id: "live", text: "Be ready to go live on Google Play when the review ends. Managed publishing works only for later updates.", stores: ["google"] },
      { id: "watch", text: "On launch day, install from the store yourself and watch crashes, sign-ups and reviews.", stores: BOTH },
    ],
  },
];

const chip = "flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border border-white/15 px-3.5 py-2 text-sm text-white/80 transition-colors hover:border-white/30 has-[:checked]:border-cyan-300/50 has-[:checked]:bg-cyan-400/[0.08] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cyan-300";

export function AppReleaseChecklist() {
  const [store, setStore] = useState<Store | "both">("both");
  const [account, setAccount] = useState<Account | "unsure">("unsure");
  const [features, setFeatures] = useState<Feature[]>(FEATURES.map((f) => f.id));
  const [done, setDone] = useState<string[]>([]);

  const applies = (t: Task) =>
    (store === "both" || t.stores.includes(store)) &&
    (account === "unsure" || !t.account || t.account === account) &&
    (!t.feature || features.includes(t.feature));

  const toggle = <T extends string>(list: T[], id: T) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const visible = STAGES.flatMap((s) => s.tasks).filter(applies);
  const finished = visible.filter((t) => done.includes(t.id)).length;

  const radios = <T extends string>(legend: string, name: string, value: T, set: (v: T) => void, options: [T, string][]) => (
    <fieldset>
      <legend className="text-sm font-medium text-white/85">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map(([v, label]) => (
          <label key={v} className={chip}>
            <input type="radio" name={name} checked={value === v} onChange={() => set(v)} className="h-4 w-4 accent-cyan-300" />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <div role="group" aria-label="App release checklist" className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-7">
      <div className="grid gap-6">
        {radios("Where will you publish?", "release-store", store, setStore, [["both", "Both stores"], ["apple", "App Store"], ["google", "Google Play"]])}
        {radios("Whose developer account?", "release-account", account, setAccount, [["unsure", "Not sure yet"], ["company", "Company"], ["personal", "Personal"]])}
        <fieldset>
          <legend className="text-sm font-medium text-white/85">What does the app have? Uncheck what does not apply.</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {FEATURES.map((f) => (
              <label key={f.id} className={chip}>
                <input type="checkbox" checked={features.includes(f.id)} onChange={() => setFeatures(toggle(features, f.id))} className="h-4 w-4 accent-cyan-300" />
                {f.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <p role="status" className="mt-7 border-t border-white/10 pt-5 text-sm text-cyan-200">
        {visible.length} tasks apply to your app. {finished} done.
      </p>
      <div className="mt-2 grid gap-x-10 md:grid-cols-2">
        {STAGES.map((stage) => {
          const tasks = stage.tasks.filter(applies);
          if (!tasks.length) return null;
          return (
            <div key={stage.title} className="mt-6">
              <h3 className="text-base font-medium text-white/90">{stage.title}</h3>
              <ul className="mt-3 space-y-1">
                {tasks.map((t) => (
                  <li key={t.id}>
                    <label className="flex cursor-pointer gap-3 py-1.5 text-sm leading-relaxed text-white/70 has-[:checked]:text-white/55 has-[:checked]:line-through">
                      <input type="checkbox" checked={done.includes(t.id)} onChange={() => setDone(toggle(done, t.id))} className="mt-0.5 h-5 w-5 shrink-0 accent-cyan-300" />
                      <span>{t.text}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
