# Blog: Enterprise Web Portal Development (December 2026)

URL: `/blogs/enterprise-web-portal-development`
Component: `components/blog/EnterprisePortalArticle.tsx`

## Keyword decision

- Primary: **enterprise web portal development** (informational). Google Autocomplete suggests the exact phrase, and the results are mostly vendor guides. No volume, difficulty or ranking data was available, and none is claimed.
- Supporting: enterprise portal development, custom web portal development, business portal development, plus role-based access, ERP and CRM integration, portal architecture and portal security.
- Commercial intent stays with `/web-development/enterprise-web-development`. "Customer portal development" stays with `/solutions/customer-portal`, and employee and vendor portals with their solution pages. The article links to all of them.

## Competitors

Read: Centangle, Netguru (about 80% in full, the rest as a summary), Panalinks, Jet Admin, Intellectsoft (about 70% in full), Fabicode, WeWeb.
Could not be read: Monocubed, Space-O, Apptunix and Solguruz (HTTP 403), Cleverence (410).

| Topic | What the seven readable pages do |
|---|---|
| Permission matrix | Three name it as a deliverable. None shows one |
| Workflow states with owners | None |
| One customer opening another's record | Centangle explains it in prose. None shows or tests it |
| Integration failure and duplicates | Netguru is strong. Centangle is brief. The rest say little or nothing |
| File upload security | Only Jet Admin |
| External users leaving | Centangle and Jet Admin, without ending sessions |
| Accessibility | Only Centangle cites WCAG |
| Statistics | WeWeb and Jet Admin use many without sources |

## Original material

One invented refrigeration supplier and one credit request, followed through a permission matrix, a state table, a lost ERP reply and an invoice access attempt. The results quoted in the article come from the program below (Node.js 24, in-memory SQLite). The "ERP" is a small stand-in server. The same author wrote the rules and the expected answers.

Results: 1,248 checks, 155 allowed, 1,093 refused, 0 mismatches. Two approvals at once: 2 saved without rechecking the state, 1 with it. Lost reply: 2 credit notes without a reference, 1 with it.

<details><summary>Test program (save as portal-test.mjs, run with Node.js 24)</summary>

```js
// Small test portal: real HTTP requests, Node.js + in-memory SQLite. All names invented.
import http from "node:http";
import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync(":memory:");
db.exec(`
CREATE TABLE memberships(user_id TEXT, account_id INT, can_view_invoices INT, status TEXT);
CREATE TABLE invoices(id INT PRIMARY KEY, account_id INT, total TEXT);
CREATE TABLE requests(id INTEGER PRIMARY KEY, account_id INT, created_by TEXT, state TEXT, recommended INT, region TEXT, supplier TEXT, amount TEXT);
CREATE TABLE history(user_id TEXT, action TEXT, request_id INT);
INSERT INTO invoices VALUES (1041,1,'820.00'),(1042,2,'1960.00');
INSERT INTO memberships VALUES ('harbor-user',1,0,'active'),('harbor-admin',1,1,'active'),('pine-admin',2,1,'active'),
 ('accountant',1,1,'active'),('accountant',2,1,'active'),('former',1,1,'removed');`);
const users = {
  "harbor-user": { role: "customer" }, "harbor-admin": { role: "customerAdmin" }, "pine-admin": { role: "customerAdmin" },
  accountant: { role: "customer" }, former: { role: "customer" }, partner: { role: "partner", accounts: [1] },
  supplier: { role: "supplier", company: "FrostCo" }, agent: { role: "employee", region: "west" },
  manager: { role: "manager", region: "west" }, manager2: { role: "manager", region: "west" }, finance: { role: "finance" }, admin: { role: "portalAdmin" },
};
const UNSAFE = "SELECT id, total FROM invoices WHERE id = :invoice_id";
const SAFE = `SELECT i.id, i.total FROM invoices i JOIN memberships m ON m.account_id = i.account_id
 WHERE i.id = :invoice_id AND m.user_id = :signed_in_user_id AND m.status = 'active' AND m.can_view_invoices = 1`;
const member = (u, a) => !!db.prepare("SELECT 1 FROM memberships WHERE user_id=? AND account_id=? AND status='active'").get(u, a);
const OPEN = ["submitted", "in_review", "info_needed"];

function may(name, action, r) {
  const u = users[name], mine = r.created_by === name, s = r.state;
  const author = { edit: ["draft", "info_needed"].includes(s), delete: s === "draft", withdraw: OPEN.includes(s) };
  if (u.role === "customer" || u.role === "customerAdmin") {
    if (!member(name, r.account_id)) return false;
    if (action === "read" || action === "create") return true;
    return (mine || u.role === "customerAdmin") && (author[action] ?? false);
  }
  if (u.role === "partner") {
    if (!u.accounts.includes(r.account_id)) return false;
    return action === "create" || (mine && (action === "read" || (author[action] ?? false)));
  }
  if (u.role === "supplier") return r.supplier === u.company && s !== "draft" && (action === "read" || (action === "reply" && s === "in_review"));
  if (u.role === "employee" || u.role === "manager") {
    if (u.region !== r.region) return false;
    if (action === "create") return true;
    if (s === "draft") return false;
    if (action === "read") return true;
    if (u.role === "employee") return { ask: s === "in_review", recommend: s === "in_review" && !r.recommended }[action] ?? false;
    const decide = s === "in_review" && !!r.recommended && !mine;
    return { reassign: ["submitted", "in_review"].includes(s), approve: decide, reject: decide }[action] ?? false;
  }
  if (u.role === "finance") return { read: ["approved", "credit_failed", "credited"].includes(s), resend: s === "credit_failed" }[action] ?? false;
  return false; // portal administrators manage accounts, not requests
}
let guard = true, gate = null; // the gate holds approvals until both have passed the permission check
const srv = http.createServer(async (q, res) => {
  const u = q.headers["x-test-user"], [, kind, id, act] = q.url.split("/");
  const send = (c, b = {}) => { res.writeHead(c); res.end(JSON.stringify(b)); };
  if (!users[u]) return send(401);
  if (kind === "invoices-login-only") { const r = db.prepare(UNSAFE).get({ invoice_id: +id }); return r ? send(200, r) : send(404); }
  if (kind === "invoices") { const r = db.prepare(SAFE).get({ invoice_id: +id, signed_in_user_id: u }); return r ? send(200, r) : send(404); }
  const r = db.prepare("SELECT * FROM requests WHERE id=?").get(+id);
  if (!r || (act !== "create" && !may(u, "read", r))) return send(404);
  if (!may(u, act, r)) return send(403);
  if (act === "approve" && gate) {
    await gate();
    const x = db.prepare(`UPDATE requests SET state='approved' WHERE id=? ${guard ? "AND state='in_review'" : ""}`).run(+id);
    if (!x.changes) return send(409);
    db.prepare("INSERT INTO history VALUES (?,?,?)").run(u, act, +id);
  }
  if (act === "edit" && r.state === "info_needed") // new facts return it to review and clear the old recommendation
    db.prepare("UPDATE requests SET state='in_review', recommended=0 WHERE id=?").run(+id);
  if (act === "read" && users[u].role === "supplier") delete r.amount;
  send(200, act === "read" ? r : {});
});
await new Promise((r) => srv.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${srv.address().port}`;
const get = (u, p) => fetch(base + p, { headers: { "x-test-user": u } }).then(async (r) => [r.status, await r.json()]);

console.log("1. INVOICES (login check only | login and ownership check)");
for (const [u, n] of [["harbor-admin", 1041], ["harbor-admin", 1042], ["harbor-user", 1041], ["accountant", 1041], ["accountant", 1042], ["former", 1041]])
  console.log("  ", u, n, (await get(u, `/invoices-login-only/${n}`))[0], "|", (await get(u, `/invoices/${n}`))[0]);

// Expected answers are typed from the published matrix, not computed from may().
const add = (c) => Number(db.prepare("INSERT INTO requests(account_id,created_by,state,recommended,region,supplier,amount) VALUES (?,?,?,?,?,?,'450.00')")
  .run(c.acc ?? 1, c.by, c.s, c.rec ?? 0, c.region ?? "west", c.sup ?? "FrostCo").lastInsertRowid);
const cases = {
  draft: { by: "harbor-user", s: "draft" }, submitted: { by: "harbor-user", s: "submitted" }, review: { by: "harbor-user", s: "in_review" },
  recommended: { by: "harbor-user", s: "in_review", rec: 1 }, info: { by: "harbor-user", s: "info_needed" }, approved: { by: "harbor-user", s: "approved", rec: 1 },
  adminDraft: { by: "harbor-admin", s: "draft" }, partnerDraft: { by: "partner", s: "draft" }, partnerInfo: { by: "partner", s: "info_needed" },
  byManager: { by: "manager", s: "in_review", rec: 1 }, failed: { by: "harbor-user", s: "credit_failed", rec: 1 }, credited: { by: "harbor-user", s: "credited", rec: 1 }, otherCompany: { acc: 2, by: "pine-admin", s: "in_review", rec: 1, region: "east", sup: "Other" },
};
const actions = ["read", "create", "edit", "withdraw", "delete", "reply", "ask", "recommend", "reassign", "approve", "reject", "resend"];
const allow = {
  "harbor-user": { draft: "read create edit delete", submitted: "read create withdraw", review: "read create withdraw", recommended: "read create withdraw", info: "read create edit withdraw", approved: "read create", adminDraft: "read create", partnerDraft: "read create", partnerInfo: "read create", byManager: "read create", failed: "read create", credited: "read create" },
  "harbor-admin": { draft: "read create edit delete", submitted: "read create withdraw", review: "read create withdraw", recommended: "read create withdraw", info: "read create edit withdraw", approved: "read create", adminDraft: "read create edit delete", partnerDraft: "read create edit delete", partnerInfo: "read create edit withdraw", byManager: "read create withdraw", failed: "read create", credited: "read create" },
  partner: { draft: "create", submitted: "create", review: "create", recommended: "create", info: "create", approved: "create", adminDraft: "create", partnerDraft: "read create edit delete", partnerInfo: "read create edit withdraw", byManager: "create", failed: "create", credited: "create" },
  supplier: { submitted: "read", review: "read reply", recommended: "read reply", info: "read", approved: "read", partnerInfo: "read", byManager: "read reply", failed: "read", credited: "read" },
  agent: { draft: "create", submitted: "read create", review: "read create ask recommend", recommended: "read create ask", info: "read create", approved: "read create", adminDraft: "create", partnerDraft: "create", partnerInfo: "read create", byManager: "read create ask", failed: "read create", credited: "read create" },
  manager: { draft: "create", submitted: "read create reassign", review: "read create reassign", recommended: "read create reassign approve reject", info: "read create", approved: "read create", adminDraft: "create", partnerDraft: "create", partnerInfo: "read create", byManager: "read create reassign", failed: "read create", credited: "read create" },
  finance: { approved: "read", failed: "read resend", credited: "read" },
  admin: {},
};
let n = 0, yes = 0, bad = 0;
for (const u of Object.keys(allow)) for (const c of Object.keys(cases)) {
  for (const a of actions) {
    const id = add(cases[c]); // a fresh request each time, because some actions change it
    const expected = (allow[u][c] ?? "").split(" ").includes(a), [status] = await get(u, `/requests/${id}/${a}`);
    n++; if (expected) yes++; if ((status === 200) !== expected) { bad++; console.log("   MISMATCH", u, c, a, status, "expected", expected); }
  }
}
console.log("2. MATRIX", { checks: n, allowed: yes, refused: n - yes, mismatches: bad });
const seen = add(cases.review);
console.log("3. AMOUNT FIELD supplier:", "amount" in (await get("supplier", `/requests/${seen}/read`))[1], "agent:", "amount" in (await get("agent", `/requests/${seen}/read`))[1]);

const replied = add({ by: "harbor-user", s: "info_needed", rec: 1 });
await get("harbor-user", `/requests/${replied}/edit`);
console.log("   manager approves on the old recommendation after a new reply:", (await get("manager", `/requests/${replied}/approve`))[0]);
async function twoManagers(withGuard) {
  guard = withGuard; const id = add(cases.recommended); let waiting = []; let passed = 0;
  gate = () => new Promise((ok) => { waiting.push(ok); if (++passed === 2) waiting.forEach((f) => f()); });
  const r = await Promise.all([get("manager", `/requests/${id}/approve`), get("manager2", `/requests/${id}/approve`)]); gate = null;
  return { answers: r.map((x) => x[0]).sort(), historyEntries: db.prepare("SELECT count(*) c FROM history WHERE request_id=?").get(id).c };
}
console.log("4. TWO MANAGERS state not rechecked:", await twoManagers(false), "state rechecked:", await twoManagers(true));

async function lostReply(withReference) { // stand-in ERP: saves, then drops the first connection
  const seenRefs = new Set(); let notes = 0, first = true;
  const erp = http.createServer((q, res) => {
    const ref = q.headers["idempotency-key"];
    if (!ref || !seenRefs.has(ref)) { notes++; if (ref) seenRefs.add(ref); }
    if (first) { first = false; return q.socket.destroy(); }
    res.end("{}");
  });
  await new Promise((r) => erp.listen(0, "127.0.0.1", r));
  let attempts = 0;
  while (attempts < 5) { attempts++; try { await fetch(`http://127.0.0.1:${erp.address().port}`, { method: "POST", headers: withReference ? { "idempotency-key": "credit-request-318" } : {} }); break; } catch { /* reply lost: try again */ } }
  erp.close(); return { attempts, creditNotes: notes };
}
console.log("5. LOST REPLY without reference:", await lostReply(false), "with reference:", await lostReply(true));
srv.close();
```

</details>

## Audits (independent reviewers)

1. 79/100. Found: the simultaneous approval test never reached its safeguard, suppliers could read drafts, some table results had not been run, states without an exit, a wrong diagram caption, unsafe caching advice, and too much length. All were fixed and the test program was extended.
2. 86/100 (new reviewer). Found: finance missing from the permission matrix, no route to withdrawal, the next person not notified, live reads missing from the diagram, and test limits not stated. All were fixed and the test program was extended.
3. 89/100 (same second reviewer, after fixes). Three small points left: the scope of withdrawal, one state description and an untested credited state. All fixed afterwards and not rescored.

## Open

- About 5,100 words against a target of 2,500 to 3,500. The brief's required sections and lists account for most of it.

## Follow-up (approved by the owner)

- One inbound link each from the enterprise web development page, the software integration article and the multi-tenant article.
