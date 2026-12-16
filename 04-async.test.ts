import { test } from "node:test";
import assert from "node:assert/strict";
import { loadRooms, loadRoomsSafe, withTimeout, retry } from "./04-async.ts";
import { flaky, delay } from "./fake-api.ts";

test("1. loadRooms runs in parallel", async () => {
  const start = Date.now();
  const rooms = await loadRooms(["r1", "r2", "r3"]);
  assert.deepEqual(
    rooms.map((r) => r.id),
    ["r1", "r2", "r3"],
  );
  assert.ok(Date.now() - start < 120, "should take ~50 ms, not 150 ms");
  await assert.rejects(loadRooms(["r1", "nope"]), /not_found/);
});

test("2. loadRoomsSafe", async () => {
  const result = await loadRoomsSafe(["r1", "nope", "r3"]);
  assert.deepEqual(
    result.loaded.map((r) => r.id),
    ["r1", "r3"],
  );
  assert.deepEqual(result.failed, ["nope"]);
});

test("3. withTimeout", async () => {
  assert.equal(
    await withTimeout(
      delay(10).then(() => "fast"),
      100,
    ),
    "fast",
  );
  await assert.rejects(
    withTimeout(
      delay(200).then(() => "slow"),
      50,
    ),
    /timeout/,
  );
});

test("4. retry", async () => {
  assert.equal(await retry(flaky("ok", 2), 3), "ok");
  await assert.rejects(retry(flaky("ok", 5), 3), /network/);
});
