import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileAsOf } from "./benches.ts";

const git = (cwd: string, ...a: string[]) => execFileSync("git", a, { cwd, stdio: "ignore", env: { ...process.env, GIT_COMMITTER_DATE: "2026-12-14T18:49:24Z", GIT_AUTHOR_DATE: "2026-12-14T18:49:24Z" } });

test("fileAsOf: committed file dates from git, an uncommitted edit from its mtime", () => {
  const root = mkdtempSync(join(tmpdir(), "fileasof-"));
  git(root, "init", "-q");
  git(root, "-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "init");
  writeFileSync(join(root, "schedule.md"), "a\n");
  git(root, "add", "schedule.md");
  git(root, "-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "-m", "schedule");
  assert.equal(fileAsOf("schedule.md", root), "2026-12-14T18:49:24.000Z");
  writeFileSync(join(root, "schedule.md"), "b\n");
  const edited = new Date("2026-12-15T20:49:30Z");
  utimesSync(join(root, "schedule.md"), edited, edited);
  assert.equal(fileAsOf("schedule.md", root), "2026-12-15T20:49:30.000Z");
});
