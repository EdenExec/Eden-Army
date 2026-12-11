import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { parseCsv, liHandle, matchOf, contactEntity, noteText, multipart, makeApi, check, load, emptyState, hasMobile, LEADS_BUCKETS, FIRST_STAGE, type Row } from "./crelate-bucket.ts";
import type { Fetcher } from "../lib/http.ts";

const row = (o: Partial<Row>): Row => ({ Ref: "T-001", Name: "Pat Example", Title: "VP Operations", Company: "Acme Builders", City: "Tampa", State: "FL", "Time Zone": "EST", LinkedIn: "https://www.linkedin.com/in/pat-example/", Mobile: "555-0100", Direct: "", "Business email": "pat@acme.example", "Phone notes": "", ...o });

/** A fake Crelate: records every call, answers from a small in-memory world. */
function fakeCrelate(world: { contacts?: Record<string, any>; search?: Record<string, string[]>; dupeOn?: string; job?: any }) {
  const calls: { method: string; path: string; body?: any }[] = [];
  let jobStatus = world.job?.SalesWorkflowItemStatusId?.Id ?? "other";
  const f: Fetcher = async (url, init = {}) => {
    const path = url.replace("https://app.crelate.com/api3/", ""); const method = init.method ?? "GET";
    const body = init.body && init.headers?.["content-type"] === "application/json" ? JSON.parse(init.body) : init.body;
    calls.push({ method, path, body });
    const ok = (data: unknown, status = 200) => ({ ok: status < 400, status, statusText: "", headers: { get: () => null }, json: async () => data, text: async () => JSON.stringify(data) });
    if (method === "GET" && path.startsWith("contacts/search")) { const q = decodeURIComponent(path.split("query=")[1]!.split("&")[0]!); return ok({ Data: (world.search?.[q] ?? []).map((Id) => ({ Id })) }); }
    if (method === "GET" && path.startsWith("contacts/")) return ok({ Data: world.contacts?.[path.slice(9)] ?? {} });
    if (method === "GET" && path.startsWith("jobs?")) return ok({ Data: [] });
    if (method === "POST" && path === "jobs") return ok({ Data: "job-1" });
    if (method === "GET" && path.startsWith("jobs/")) return ok({ Data: { Id: "job-1", SalesWorkflowItemStatusId: { Id: jobStatus } } });
    if (method === "POST" && path.startsWith("workflows/sales/stages/change")) { jobStatus = LEADS_BUCKETS; return ok({ Data: true }); }
    if (method === "GET" && path.startsWith("companies")) return ok({ Data: [{ Id: "co-1", Name: "Acme Builders" }] });
    if (method === "POST" && path === "contacts/bulk") {
      if (world.dupeOn && body.entities[0].ExternalPrimaryKey.endsWith(world.dupeOn)) return ok({ Errors: [{ Type: "DuplicateFound", Message: "A duplicate record of type Contacts with ID 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee' was found." }] }, 409);
      return ok({ Data: ["new-1"] });
    }
    return ok({ Data: true });
  };
  return { f, calls };
}

describe("sheet parsing and matching", () => {
  test("quoted commas, BOM and blank trailing line", () => {
    const r = parseCsv('﻿Ref,Name,Company\nA-1,"Smith, Jo","X, Inc"\n');
    assert.deepEqual(r, [{ Ref: "A-1", Name: "Smith, Jo", Company: "X, Inc" }]);
  });
  test("a LinkedIn search link is not a profile, so it never matches", () => {
    assert.equal(liHandle("https://www.linkedin.com/search/results/people/?keywords=Pat"), "");
    assert.equal(liHandle("https://www.linkedin.com/in/pat-example/"), "pat-example");
  });
  test("LinkedIn match beats company match; a different company is no match", () => {
    assert.equal(matchOf(row({}), { Websites_LinkedIn: [{ Value: "linkedin.com/in/pat-example" }] }), "match-linkedin");
    assert.equal(matchOf(row({ LinkedIn: "" }), { CurrentPosition: { CompanyId: { Title: "Acme Builders Inc" } } }), "match-name-company");
    assert.equal(matchOf(row({ LinkedIn: "" }), { CurrentPosition: { CompanyId: { Title: "Other Co" } } }), null);
  });
  test("a contact entity carries no personal email, address or pay, and keeps the company as text when Crelate has no company", () => {
    const e: any = contactEntity(row({}), "T-001", null);
    assert.equal(e.CurrentPosition.Details, "Acme Builders");
    assert.equal(e.EmailAddresses_Personal, undefined); assert.equal(e.Addresses_Home, undefined); assert.equal(e.Salary, undefined);
    assert.equal((contactEntity(row({}), "T-001", "co-1") as any).CurrentPosition.CompanyId.Id, "co-1");
  });
  test("the note names the source, time zone and DNC flag", () => {
    assert.equal(noteText(row({}), "2026-12-08", "ZoomInfo", true, true), "Eden lead load 2026-12-08 (ZoomInfo). Time zone: EST. ZoomInfo DNC flag on mobile.");
  });
  test("mobile presence reads the typed mobile slot", () => {
    assert.equal(hasMobile({ PhoneNumbers_Mobile: [{ Value: "x" }] }), true);
    assert.equal(hasMobile({ PhoneNumbers_Work_Direct: [{ Value: "x" }] }), false);
  });
  test("multipart body names the field and carries the JSON", () => {
    const m = multipart("changeStageRequest", { a: 1 });
    assert.match(m.type, /^multipart\/form-data; boundary=/); assert.match(m.body, /name="changeStageRequest"\r\n\r\n\{"a":1\}/);
  });
});

describe("check (read-only)", () => {
  test("classifies match, name-only and new, and never writes", async () => {
    const { f, calls } = fakeCrelate({ search: { "Pat Example": ["c1"], "Lee Other": ["c2"] }, contacts: { c1: { Websites_LinkedIn: [{ Value: "linkedin.com/in/pat-example" }], PhoneNumbers_Mobile: [{ Value: "x" }] }, c2: { CurrentPosition: { CompanyId: { Title: "Elsewhere" } } } } });
    const res = await check(makeApi("k", f, 0), [row({}), row({ Ref: "T-002", Name: "Lee Other", LinkedIn: "" }), row({ Ref: "T-003", Name: "New Person" })]);
    assert.deepEqual(res.map((r) => [r.status, r.crelateHasMobile]), [["match-linkedin", true], ["name-only", false], ["new", false]]);
    assert.ok(calls.every((c) => c.method === "GET"));
  });
});

describe("load", () => {
  const opts = { job: "Test Bucket - FL", ownerId: "u1", date: "2026-12-08", source: "ZoomInfo" };
  test("creates the bucket in Leads / Buckets, a new contact with a note, everyone at the first stage", async () => {
    const { f, calls } = fakeCrelate({});
    const S = emptyState();
    const res = await load(makeApi("k", f, 0), [row({})], [{ ref: "T-001", status: "new", crelateId: null, crelateHasMobile: false, dnc: false }], opts, S);
    assert.equal(S.jobId, "job-1");
    assert.ok(calls.some((c) => c.path === "workflows/sales/stages/change" && String(c.body).includes(LEADS_BUCKETS)));
    assert.deepEqual(calls.find((c) => c.path.startsWith("jobs/job-1/contacts"))!.body, { statusId: FIRST_STAGE });
    assert.deepEqual([res.created, res.notes, res.onBucket, res.errors], [1, 1, 1, 0]);
  });
  test("an existing person: mobile filled only when blank, nothing else written, no note", async () => {
    const { f, calls } = fakeCrelate({ contacts: { has: { PhoneNumbers_Mobile: [{ Value: "x" }] }, blank: {} } });
    const S = emptyState();
    await load(makeApi("k", f, 0), [row({ Ref: "A" }), row({ Ref: "B" })], [
      { ref: "A", status: "match-linkedin", crelateId: "has", crelateHasMobile: true, dnc: false },
      { ref: "B", status: "match-name-company", crelateId: "blank", crelateHasMobile: false, dnc: false },
    ], opts, S);
    const patches = calls.filter((c) => c.method === "PATCH");
    assert.equal(patches.length, 1); assert.equal(patches[0]!.path, "contacts/blank");
    assert.deepEqual(Object.keys(patches[0]!.body.entity), ["PhoneNumbers_Mobile"]);
    assert.equal(calls.filter((c) => c.path === "notes" || c.path === "contacts/bulk").length, 0);
    assert.deepEqual(S.mobile, { A: "had", B: "filled" });
  });
  test("Crelate's duplicate refusal links the existing record instead of failing", async () => {
    const { f } = fakeCrelate({ dupeOn: "T-001", contacts: { "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee": {} } });
    const S = emptyState();
    const res = await load(makeApi("k", f, 0), [row({})], [{ ref: "T-001", status: "new", crelateId: null, crelateHasMobile: false, dnc: false }], opts, S);
    assert.equal(S.dupe["T-001"], "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee");
    assert.deepEqual([res.created, res.caughtByCrelateDuplicateCheck, res.mobileFilled, res.notes, res.errors], [0, 1, 1, 0, 0]);
  });
  test("a re-run with the saved state writes nothing new", async () => {
    const first = fakeCrelate({}); const S = emptyState();
    const chk = [{ ref: "T-001", status: "new" as const, crelateId: null, crelateHasMobile: false, dnc: false }];
    await load(makeApi("k", first.f, 0), [row({})], chk, opts, S);
    const again = fakeCrelate({ job: { SalesWorkflowItemStatusId: { Id: LEADS_BUCKETS } } });
    await load(makeApi("k", again.f, 0), [row({})], chk, opts, S);
    assert.deepEqual(again.calls.filter((c) => c.method !== "GET"), []);
  });
  test("--add-only puts existing people on the bucket and writes nothing else, and creates nobody", async () => {
    const { f, calls } = fakeCrelate({ contacts: { blank: {} } });
    const S = emptyState();
    const res = await load(makeApi("k", f, 0), [row({ Ref: "A" }), row({ Ref: "B" })], [
      { ref: "A", status: "match-linkedin", crelateId: "blank", crelateHasMobile: false, dnc: false },
      { ref: "B", status: "new", crelateId: null, crelateHasMobile: false, dnc: false },
    ], { ...opts, addOnly: true }, S);
    assert.equal(calls.filter((c) => c.method === "PATCH" || c.path === "contacts/bulk" || c.path === "notes").length, 0);
    assert.deepEqual([res.onBucket, res.created, res.errors], [1, 0, 1]);
  });
});
