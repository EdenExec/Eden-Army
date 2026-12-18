// node workshop/workforce/scorecard-audit.ts --week-ending 2026-12-17
// Read-only audit of the Friday scorecard numbers (Kev, 18 Dec 2026: "these are not accurate for everyone's
// scorecard; we need to audit this"). For the scored week (Fri 00:00 to Thu 23:59 Pacific) it pulls EVERY
// activity type from Crelate and shows, per roster person: what the scorecard counts, the same activities
// credited by creator instead of owner, activities shared by several owners, and the activity types the
// scorecard does not count at all. Counts only: never a name, a phone number or the API key.
import "../lib/env.ts";
import { addDays, ptMidnightUtc, ptDate, ROSTER, VERBS } from "./recruiting-board.ts";

const flag: Record<string, string> = {};
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i += 2) flag[args[i]!.replace(/^--/, "")] = args[i + 1]!;
const key = process.env.CRELATE_API_KEY!;
const weekEnd = flag["week-ending"]!;
const fromMs = ptMidnightUtc(addDays(weekEnd, -6)), toMs = ptMidnightUtc(addDays(weekEnd, 1));
const API = "https://app.crelate.com/api3/";
async function get(path: string): Promise<any> {
  for (let i = 0; ; i++) {
    const r = await fetch(API + path, { headers: { "X-Api-Key": key } });
    if (r.status === 429 && i < 4) { await new Promise((s) => setTimeout(s, 1500 * (i + 1))); continue; }
    if (!r.ok) throw new Error(`HTTP ${r.status} on ${path.split("?")[0]}`);
    return r.json();
  }
}
async function pageAll(path: string) { const out: any[] = []; for (let off = 0; off < 40000; off += 200) { const j = await get(`${path}&limit=200&offset=${off}`); out.push(...(j.Data ?? [])); if ((j.Data ?? []).length < 200) break; } return out; }
const after = new Date(fromMs).toISOString().replace(".000Z", "Z");
const acts = (await pageAll(`activities?when_after=${after}&fields=Id,VerbId,ParentId,When,Owners,CreatedById`)).filter((a) => { const t = Date.parse(a.When ?? ""); return t >= fromMs && t < toMs; });
const types: Record<string, string> = {};
try { const t = await get("activitytypes?limit=500"); for (const x of t.Data ?? []) types[x.Id] = x.Title ?? x.Name ?? x.Id; } catch {}
const vname: Record<string, string> = {}; for (const [k, v] of Object.entries(VERBS)) vname[v] = k;
const slugOf = new Map<string, string>(); for (const p of ROSTER) for (const id of p.ids) slugOf.set(id, p.slug);
type Row = { owner: Record<string, number>; creator: Record<string, number>; shared: number; ownerNotCreator: number; other: Record<string, number>; rpDays: Record<string, number> };
const per: Record<string, Row> = {};
const R = (s: string) => (per[s] ??= { owner: {}, creator: {}, shared: 0, ownerNotCreator: 0, other: {}, rpDays: {} });
let unrostered = 0;
for (const a of acts) {
  const v = a.VerbId?.Id ?? "", m = vname[v];
  const owners = [...new Set((a.Owners ?? []).map((o: any) => slugOf.get(o?.Id)).filter(Boolean))] as string[];
  const creator = slugOf.get(a.CreatedById?.Id ?? "");
  if (!owners.length && !creator) { unrostered++; continue; }
  const credited = owners.length ? owners : creator ? [creator] : [];
  for (const s of credited) {
    const r = R(s);
    if (m) { r.owner[m] = (r.owner[m] ?? 0) + 1; if (m === "rp") { const d = ptDate(Date.parse(a.When)); r.rpDays[d] = (r.rpDays[d] ?? 0) + 1; } }
    else { const t = types[v] ?? v.slice(0, 8); r.other[t] = (r.other[t] ?? 0) + 1; }
    if (owners.length > 1) r.shared++;
    if (creator && creator !== s) r.ownerNotCreator++;
  }
  if (m && creator) { const r = R(creator); r.creator[m] = (r.creator[m] ?? 0) + 1; }
}
console.log(`Window ${new Date(fromMs).toISOString()} to ${new Date(toMs).toISOString()}; ${acts.length} activities, ${unrostered} by people not on the roster`);
for (const [s, r] of Object.entries(per)) {
  console.log(`\n${s}`);
  console.log("  counted (owner credit, all activities):", JSON.stringify(r.owner));
  console.log("  same verbs by creator:               ", JSON.stringify(r.creator));
  console.log(`  shared with another owner: ${r.shared}; credited here but created by someone else: ${r.ownerNotCreator}`);
  console.log("  RPs by day:", JSON.stringify(r.rpDays));
  console.log("  not counted (other types):", JSON.stringify(Object.fromEntries(Object.entries(r.other).sort((a, b) => b[1] - a[1]).slice(0, 8))));
}
