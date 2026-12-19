// Crelate lead-bucket loader (Q). Turns a finished lead sheet (projects/team-hub/lead-gen-for-evan sheet format) into a Crelate bucket.
//
//   node workshop/workforce/crelate-bucket.ts check <sheet.csv> --out <check.json>
//       Read-only. Matches every row against Crelate (LinkedIn first, then name plus company) and writes who is already there
//       and whether they already have a mobile. Free: use it before a ZoomInfo export to strike people Eden already has.
//   node workshop/workforce/crelate-bucket.ts load <sheet.csv> --check <check.json> --qc <id> --job "<bucket name>" --owner-id <crelate user id> --state <state.json>
//       Writes to Crelate. Refused unless QC <id> is in qc/approved (Kev's two taps). Creates the bucket job in Leads / Buckets, creates
//       new contacts with one lead-load note, fills a blank mobile only on people already in Crelate (nothing else changes), and puts
//       everyone on the bucket at its first stage. --add-only: existing contacts only; creates nobody and changes no field. Checkpointed in <state.json>: a re-run never creates anyone twice.
//
// Prints counts only. Phone numbers, emails and names never reach stdout, logs or the repo; sheets and state files live in the scratchpad.
import "../lib/env.ts";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { defaultFetcher, type Fetcher } from "../lib/http.ts";
import { isApproved } from "../core/qc.ts";

export const API = "https://app.crelate.com/api3/";
export const LEADS_BUCKETS = "f813eba0-9d99-4c7a-43c8-90b4afefdc08"; // job sales status "Leads / Buckets" (not an active-JO column)
export const FIRST_STAGE = "9efe042d-99fd-40aa-2bbc-54b2afefdc08"; // "Dawg Pound", the first stage on a bucket
export const RECRUITING = "f6ef012f-998d-4132-b38b-a17a00b2b958";
const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36";

export type Row = Record<string, string>;
export type CheckStatus = "match-linkedin" | "match-name-company" | "name-only" | "new" | "error";
export type CheckRow = { ref: string; status: CheckStatus; crelateId: string | null; crelateHasMobile: boolean; dnc: boolean };
export type State = { jobId: string | null; contact: Record<string, string>; dupe: Record<string, string>; mobile: Record<string, "filled" | "had">; onJob: Record<string, 1>; note: Record<string, 1>; companies: Record<string, string | null>; errors: { ref: string; step: string; e: string }[] };

export function parseCsv(t: string): Row[] {
  const rows: string[][] = []; let row: string[] = [], f = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"' && t[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; }
    else if (c === '"') q = true; else if (c === ",") { row.push(f); f = ""; } else if (c === "\n") { row.push(f); rows.push(row); row = []; f = ""; } else if (c !== "\r") f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  const h = (rows.shift() ?? []).map((x) => x.replace(/^﻿/, "").trim());
  return rows.filter((r) => r.length > 1).map((r) => Object.fromEntries(h.map((k, i) => [k, (r[i] ?? "").trim()])));
}

export const normUrl = (s: string) => String(s || "").toLowerCase().replace(/https?:\/\/(www\.)?/, "").replace(/\/+$/, "").trim();
export const normCo = (s: string) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "").replace(/(inc|llc|co|corp|construction|company|group)$/g, "");
/** The LinkedIn handle (last path segment) or "" for search links and blanks, so a search URL never counts as a match. */
export const liHandle = (s: string) => (/linkedin\.com\/in\//i.test(s) ? normUrl(s).split("/").filter(Boolean).pop() ?? "" : "");
export const isDnc = (r: Row) => /\bdnc\b|do not call/i.test(r["Phone notes"] ?? "");
export function splitName(n: string) { const p = n.trim().split(/\s+/); const first = p.shift() ?? ""; return { first, last: p.join(" ") }; }
export function hasMobile(c: any): boolean { const pm = c?.PhoneNumbers_Mobile; return Array.isArray(pm) ? pm.some((x: any) => x?.Value) : !!pm?.Value; }

/** Does a Crelate contact match a sheet row? LinkedIn handle first, then the first 8 letters of the company. */
export function matchOf(r: Row, c: any): "match-linkedin" | "match-name-company" | null {
  const h = liHandle(r.LinkedIn ?? "");
  if (h && JSON.stringify(c?.Websites_LinkedIn ?? c?.Websites ?? "").toLowerCase().includes(h)) return "match-linkedin";
  const co = normCo(r.Company ?? "").slice(0, 8);
  if (co && normCo(JSON.stringify(c?.CurrentPosition ?? c?.AccountId ?? "")).includes(co)) return "match-name-company";
  return null;
}

export function contactEntity(r: Row, ref: string, companyId: string | null) {
  const { first, last } = splitName(r.Name ?? "");
  const ph = (v?: string) => (v ? { Value: v, IsPrimary: false } : undefined);
  const e: Record<string, unknown> = {
    FirstName: first, LastName: last, ExternalPrimaryKey: `eden-lead-${ref}`,
    CurrentPosition: { IsPrimary: true, JobTitle: r.Title || null, ...(companyId ? { CompanyId: { Id: companyId } } : { Details: r.Company || null }) },
    PhoneNumbers_Mobile: ph(r.Mobile), PhoneNumbers_Work_Direct: ph(r.Direct),
    EmailAddresses_Work: r["Business email"] ? { Value: r["Business email"], IsPrimary: true } : undefined,
    Websites_LinkedIn: liHandle(r.LinkedIn ?? "") ? { Value: r.LinkedIn, IsPrimary: true } : undefined,
    Addresses_Business: r.City || r.State ? { City: r.City || null, State: r.State || null, IsPrimary: true } : undefined,
  };
  for (const k of Object.keys(e)) if (e[k] === undefined) delete e[k];
  return e;
}

export function noteText(r: Row, date: string, source: string, companyLinked: boolean, dnc: boolean) {
  return [`Eden lead load ${date} (${source}).`, r["Time Zone"] ? `Time zone: ${r["Time Zone"]}.` : "", !companyLinked && r.Company ? `Company: ${r.Company}.` : "", dnc ? "ZoomInfo DNC flag on mobile." : ""].filter(Boolean).join(" ");
}

/** Crelate's stage-change endpoint only takes multipart; the shared fetcher sends string bodies, so build the form by hand. */
export function multipart(field: string, json: unknown) {
  const b = "----eden" + Math.random().toString(16).slice(2);
  return { body: `--${b}\r\nContent-Disposition: form-data; name="${field}"\r\n\r\n${JSON.stringify(json)}\r\n--${b}--\r\n`, type: `multipart/form-data; boundary=${b}` };
}

export function makeApi(key: string, fetcher: Fetcher = defaultFetcher, pause = 400) {
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
  return async function call(method: string, path: string, body?: unknown, contentType = "application/json"): Promise<any> {
    for (let a = 0; ; a++) {
      const res = await fetcher(API + path, { method, headers: { "X-Api-Key": key, "user-agent": UA, ...(body !== undefined ? { "content-type": contentType } : {}) }, body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body) });
      if (res.status === 429 && a < 5) { await sleep(2500 * (a + 1)); continue; }
      const t = await res.text(); if (pause) await sleep(pause);
      if (!res.ok) {
        const dup = t.match(/DuplicateFound[^']*'([0-9a-f-]{36})'/);
        if (dup) throw Object.assign(new Error(`HTTP ${res.status} duplicate on ${method} ${path.split("?")[0]}`), { duplicateOf: dup[1] });
        throw new Error(`HTTP ${res.status} on ${method} ${path.split("?")[0]}`); // status and endpoint only, never the body (it can echo phones)
      }
      return t ? JSON.parse(t) : {};
    }
  };
}
export type Call = ReturnType<typeof makeApi>;

export async function check(call: Call, rows: Row[]): Promise<CheckRow[]> {
  const out: CheckRow[] = [];
  for (const r of rows) {
    let status: CheckStatus = "new", id: string | null = null, mob = false;
    try {
      const hits = ((await call("GET", `contacts/search?query=${encodeURIComponent(r.Name ?? "")}&limit=10`)).Data ?? []) as any[];
      for (const h of hits.slice(0, 5)) {
        const c = (await call("GET", `contacts/${h.Id}`)).Data ?? {};
        const m = matchOf(r, c);
        if (m) { status = m; id = h.Id; mob = hasMobile(c); break; }
        status = "name-only";
      }
    } catch { status = "error"; }
    out.push({ ref: r.Ref ?? "", status, crelateId: id, crelateHasMobile: mob, dnc: isDnc(r) });
  }
  return out;
}

export function emptyState(): State { return { jobId: null, contact: {}, dupe: {}, mobile: {}, onJob: {}, note: {}, companies: {}, errors: [] }; }

export async function load(call: Call, rows: Row[], checked: CheckRow[], opts: { job: string; ownerId: string; date: string; source: string; addOnly?: boolean }, S: State, save: () => void = () => {}) {
  const byRef = new Map(checked.map((c) => [c.ref, c]));
  const err = (ref: string, step: string, e: unknown) => { S.errors.push({ ref, step, e: String(e).slice(0, 200) }); save(); };
  if (!S.jobId) {
    // The name filter 500s on an apostrophe and 400s on an empty value: search on the longest plain word, page, compare exactly.
    const word = opts.job.replace(/[^A-Za-z0-9 ]/g, " ").split(/\s+/).filter(Boolean).sort((a, b) => b.length - a.length)[0] ?? "";
    let hit: any = null;
    for (let off = 0; word && !hit && off < 1000; off += 100) {
      const page = ((await call("GET", `jobs?name=${encodeURIComponent(word)}&limit=100&offset=${off}`)).Data ?? []) as any[];
      hit = page.find((j) => j.Name === opts.job) ?? null;
      if (page.length < 100) break;
    }
    S.jobId = hit ? hit.Id : (await call("POST", "jobs", { entity: { Name: opts.job, Owners: [{ Id: opts.ownerId, IsPrimary: true }], WorkflowTypeId: { Id: RECRUITING } } })).Data;
    save();
  }
  const job = (await call("GET", `jobs/${S.jobId}`)).Data ?? {};
  if (job.SalesWorkflowItemStatusId?.Id !== LEADS_BUCKETS) {
    const m = multipart("changeStageRequest", { TargetId: { Id: S.jobId, EntityName: "Jobs" }, WorkflowStageId: LEADS_BUCKETS });
    await call("POST", "workflows/sales/stages/change", m.body, m.type);
  }
  const companyId = async (name: string) => {
    const k = name.toLowerCase(); if (!k) return null; if (k in S.companies) return S.companies[k]!;
    const hit = ((await call("GET", `companies?names=${encodeURIComponent(name)}&limit=10`)).Data ?? []).find((c: any) => String(c.Name ?? "").toLowerCase() === k);
    S.companies[k] = hit ? hit.Id : null; return S.companies[k]!;
  };
  for (const r of rows) {
    const ref = r.Ref ?? ""; const c = byRef.get(ref);
    if (!ref || !c || c.status === "error") { err(ref, "check", "no check result; re-run check for this row"); continue; }
    const matched = c.status.startsWith("match");
    let existing = matched || !!S.dupe[ref];
    let cid: string | null = matched ? c.crelateId : S.dupe[ref] ?? S.contact[ref] ?? null;
    if (!existing && opts.addOnly) { err(ref, "check", "not in Crelate; add-only load creates nobody"); continue; }
    if (!existing && !cid) {
      try {
        const co = await companyId(r.Company ?? "");
        cid = ((await call("POST", "contacts/bulk", { entities: [contactEntity(r, ref, co)] })).Data ?? [])[0] ?? null;
        if (!cid) throw new Error("no id returned");
        S.contact[ref] = cid; save();
      } catch (e: any) {
        if (!e?.duplicateOf) { err(ref, "create", e); continue; }
        S.dupe[ref] = cid = e.duplicateOf; existing = true; save(); // Crelate already holds this person under another match
      }
    }
    if (existing && opts.addOnly && !cid) { err(ref, "check", "add-only load needs a Crelate id for every row"); continue; }
    if (existing && !opts.addOnly && r.Mobile && !S.mobile[ref]) {
      try {
        const had = hasMobile((await call("GET", `contacts/${cid}`)).Data);
        if (!had) await call("PATCH", `contacts/${cid}`, { entity: { PhoneNumbers_Mobile: { Value: r.Mobile, IsPrimary: false } } });
        S.mobile[ref] = had ? "had" : "filled"; save();
      } catch (e) { err(ref, "mobile", e); }
    }
    if (!S.onJob[ref]) {
      try { await call("POST", `jobs/${S.jobId}/contacts?contact_ids=${cid}`, { statusId: FIRST_STAGE }); S.onJob[ref] = 1; save(); } catch (e) { err(ref, "job", e); }
    }
    if (!existing && !S.note[ref]) {
      try {
        const text = noteText(r, opts.date, opts.source, !!S.companies[(r.Company ?? "").toLowerCase()], c.dnc);
        await call("POST", "notes", { entity: { ParentId: { Id: cid, EntityName: "Contacts" }, RegardingId: { Id: S.jobId }, Display: text, ExternalPrimaryKey: `eden-lead-note-${ref}` } });
        S.note[ref] = 1; save();
      } catch (e) { err(ref, "note", e); }
    }
  }
  return summary(S);
}

export function summary(S: State) {
  const m = Object.values(S.mobile);
  return { created: Object.keys(S.contact).length, alreadyInCrelate: Object.keys(S.onJob).filter((r) => !S.contact[r]).length,caughtByCrelateDuplicateCheck: Object.keys(S.dupe).length, mobileFilled: m.filter((x) => x === "filled").length, onBucket: Object.keys(S.onJob).length, notes: Object.keys(S.note).length, companiesLinked: Object.values(S.companies).filter(Boolean).length, errors: S.errors.length };
}

export function checkCounts(c: CheckRow[]) {
  const n = (s: string) => c.filter((x) => x.status === s).length;
  return { rows: c.length, matchLinkedIn: n("match-linkedin"), matchNameCompany: n("match-name-company"), nameOnly: n("name-only"), new: n("new"), errors: n("error"), alreadyHaveMobile: c.filter((x) => x.crelateHasMobile).length, dnc: c.filter((x) => x.dnc).length };
}

async function main(argv: string[]) {
  const [cmd, csv] = argv; const flag = (n: string) => { const i = argv.indexOf(`--${n}`); return i > 0 ? argv[i + 1] : undefined; };
  const key = process.env.CRELATE_API_KEY; if (!key) throw new Error("CRELATE_API_KEY is not set (Network secrets)");
  if (!csv || !existsSync(csv)) throw new Error("Usage: see the top of workshop/workforce/crelate-bucket.ts");
  const call = makeApi(key); const rows = parseCsv(readFileSync(csv, "utf8"));
  if (cmd === "check") {
    const out = flag("out"); if (!out) throw new Error("check needs --out <check.json>");
    const c = await check(call, rows); writeFileSync(out, JSON.stringify(c, null, 1)); console.log(checkCounts(c));
  } else if (cmd === "load") {
    const [chk, qc, job, owner, state] = ["check", "qc", "job", "owner-id", "state"].map(flag);
    if (!chk || !qc || !job || !owner || !state) throw new Error("load needs --check --qc --job --owner-id --state");
    if (!isApproved("qc", qc)) throw new Error(`QC ${qc} is not approved. Nothing written. Kev approves with two taps in the Command Center.`);
    const S: State = existsSync(state) ? { ...emptyState(), ...JSON.parse(readFileSync(state, "utf8")) } : emptyState();
    const res = await load(call, rows, JSON.parse(readFileSync(chk, "utf8")), { job, ownerId: owner, date: new Date().toISOString().slice(0, 10), source: flag("source") ?? "ZoomInfo", addOnly: argv.includes("--add-only") }, S, () => writeFileSync(state, JSON.stringify(S, null, 1)));
    console.log({ job, ...res, errorSteps: S.errors.map((x) => `${x.ref}:${x.step}`).slice(0, 20) });
  } else throw new Error(`Unknown command "${cmd}" (check or load)`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) main(process.argv.slice(2)).catch((e) => { console.error(String(e?.message ?? e)); process.exit(1); });
