// node --test tests/timer/test_worker.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { beforeEach, test } from "node:test";
import { tick } from "../../working-space/tools/timer/worker.js";

const env = { REPO: "o/r", WORKFLOW: "w.yml", GITHUB_TOKEN: "t" };
const at = (minute) => Date.parse(`2027-01-05T17:${minute}:00Z`);
const config = readFileSync(new URL("../../working-space/tools/timer/wrangler.jsonc", import.meta.url), "utf8");
let runs, status, dispatches, queries;

beforeEach(() => {
  runs = []; status = 200; dispatches = []; queries = [];
  globalThis.fetch = async (url, init) => {
    if (status !== 200) return new Response("bad key", { status });
    if (url.endsWith("/dispatches")) {
      dispatches.push(JSON.parse(init.body));
      return new Response(null, { status: 204 });
    }
    queries.push(new URL(url).searchParams);
    return Response.json({ workflow_runs: runs });
  };
});

test("starts a real run when there is none", async () => {
  assert.equal(await tick(env, at(17)), "started");
  assert.deepEqual(dispatches, [{ ref: "main" }]);
  assert.equal(queries[0].get("created"), ">=2027-01-05T17:00:00Z");
});

test("does not start a second run", async () => {
  runs = [{ html_url: "u" }];
  assert.equal(await tick(env, at(32)), "already-running");
  assert.equal(dispatches.length, 0);
});

test("tries again when the first call left no run", async () => {
  assert.equal(await tick(env, at(32)), "started");
});

test("the last tick calls again only when there is still no run", async () => {
  assert.equal(await tick(env, at(42)), "started");
  runs = [{ html_url: "u" }];
  assert.equal(await tick(env, at(42)), "already-running");
  assert.equal(dispatches.length, 1);
});

test("a bad key fails with its status and never leaks", async () => {
  status = 401;
  await assert.rejects(tick(env, at(17)), (e) => /401/.test(e.message) && !e.message.includes("Bearer"));
});

test("the schedule names Tuesday, stays in one hour", () => {
  const cron = config.match(/"crons": \["([^"]+)"/)[1];
  assert.equal(cron, "17,32,42 17 * * TUE");
});

test("the workflow it calls exists, can be dispatched and has no schedule of its own", () => {
  const file = config.match(/"WORKFLOW": "([^"]+)"/)[1];
  const workflow = readFileSync(new URL(`../../.github/workflows/${file}`, import.meta.url), "utf8");
  assert.match(workflow, /^  workflow_dispatch:/m);
  assert.doesNotMatch(workflow, /^  schedule:/m);
});

test("it does not take the name of the other channel's worker", () => {
  assert.match(config, /"name": "dart-media-timer"/);
});
